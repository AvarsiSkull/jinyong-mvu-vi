{
const JY_VERSION_PATTERN=/^(0|[1-9]\d{0,5})\.(0|[1-9]\d{0,5})\.(0|[1-9]\d{0,5})$/;
const JY_DIGEST_PATTERN=/^[a-f0-9]{64}$/;
const JY_UPDATE_PRODUCT='jinyong-jianghu';

function compareJinyongVersions(a,b) {
  const left=a.split('.').map(Number),right=b.split('.').map(Number);
  return left[0]-right[0] || left[1]-right[1] || left[2]-right[2];
}

function jinyongRoots(ref) {
  return ['https://raw.githubusercontent.com/AvarsiSkull/jinyong-mvu-vi/main/jinyong/',
    'https://testingcf.jsdelivr.net/gh/AvarsiSkull/jinyong-mvu-vi@main/jinyong/',
    'https://cdn.jsdelivr.net/gh/AvarsiSkull/jinyong-mvu-vi@main/jinyong/'];
}

// Trên HTTP mạng nội bộ, Web Crypto có thể không khả dụng. Phân mảnh và kịch bản vẫn dùng cùng một SHA-256.
async function jinyongSHA256(input,subtle) {
  const bytes=typeof input==='string'?new TextEncoder().encode(input):new Uint8Array(input);
  if (subtle) return Array.from(new Uint8Array(await subtle.digest('SHA-256',bytes)),n=>n.toString(16).padStart(2,'0')).join('');
  const k=[0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
    0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
    0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
    0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
    0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
    0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
    0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
    0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
  const h=new Uint32Array([0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19]);
  const padded=new Uint8Array(Math.ceil((bytes.length+9)/64)*64);
  padded.set(bytes);padded[bytes.length]=0x80;
  const words=new DataView(padded.buffer),w=new Uint32Array(64);
  words.setUint32(padded.length-8,Math.floor(bytes.length/0x20000000));
  words.setUint32(padded.length-4,bytes.length*8);
  const rotate=(n,s)=>(n>>>s)|(n<<(32-s));
  for(let offset=0;offset<padded.length;offset+=64) {
    for(let i=0;i<16;i++) w[i]=words.getUint32(offset+i*4);
    for(let i=16;i<64;i++) {
      const x=w[i-15],y=w[i-2];
      w[i]=w[i-16]+(rotate(x,7)^rotate(x,18)^(x>>>3))+w[i-7]+(rotate(y,17)^rotate(y,19)^(y>>>10));
    }
    let [a,b,c,d,e,f,g,last]=h;
    for(let i=0;i<64;i++) {
      const t=last+(rotate(e,6)^rotate(e,11)^rotate(e,25))+((e&f)^(~e&g))+k[i]+w[i];
      const u=(rotate(a,2)^rotate(a,13)^rotate(a,22))+((a&b)^(a&c)^(b&c));
      last=g;g=f;f=e;e=(d+t)>>>0;d=c;c=b;b=a;a=(t+u)>>>0;
    }
    const add=[a,b,c,d,e,f,g,last];
    for(let i=0;i<8;i++) h[i]+=add[i];
  }
  return Array.from(h,n=>n.toString(16).padStart(8,'0')).join('');
}

async function readJinyongFile(roots,file,request,subtle,{digest,json=true}={}) {
  for(const root of roots) {
    try {
      const response=await request(root+file,{signal:AbortSignal.timeout(45000)});
      if(!response.ok) continue;
      const bytes=await response.arrayBuffer();
      if(digest && await jinyongSHA256(bytes,subtle)!==digest) continue;
      const text=new TextDecoder().decode(bytes);
      return json?JSON.parse(text):text;
    } catch { /* Máy chủ gương tiếp theo cung cấp cùng một phiên bản cố định. */ }
  }
  throw new Error('Không thể tải xuống hoàn chỉnh '+file+', vui lòng thử lại sau.');
}

async function downloadJinyongWorldbook(release,request,subtle,report) {
  const read=(file,digest)=>readJinyongFile(release.roots,file,request,subtle,{digest});
  report('Đang đọc mục lục worldbook…');
  const manifest=await read('manifest.json',release.digest);
  if (manifest?.version!==release.version || manifest.name!==release.name || (release.count!=null && manifest.count!==release.count) ||
      !Array.isArray(manifest.parts) || !manifest.parts.length ||
      manifest.parts.some((part,i)=>part?.file!=='part-'+String(i+1).padStart(2,'0')+'.json' ||
        !Number.isInteger(part.count) || part.count<=0 || !/^[a-f0-9]{64}$/.test(part.sha256)) ||
      manifest.parts.reduce((n,part)=>n+part.count,0)!==manifest.count) {
    throw new Error('Mục lục worldbook không khớp với phiên bản thẻ nhân vật, vui lòng thử lại.');
  }

  let received=0;
  const entries=[];
  for (let offset=0;offset<manifest.parts.length;offset+=4) {
    const batch=await Promise.allSettled(manifest.parts.slice(offset,offset+4).map(async part=>{
      const rows=await read(part.file,part.sha256);
      if (!Array.isArray(rows) || rows.length!==part.count || rows.some(entry=>
        !Number.isInteger(entry?.id) || typeof entry.comment!=='string' ||
        typeof entry.content!=='string' || typeof entry.enabled!=='boolean' || !Array.isArray(entry.keys))) {
        throw new Error('Nội dung phân mảnh worldbook '+part.file+' không đầy đủ, vui lòng thử lại.');
      }
      report('Đang tải xuống worldbook '+(++received)+' / '+manifest.parts.length);
      return rows;
    }));
    for (const result of batch) {
      if (result.status==='rejected') throw result.reason;
      entries.push(...result.value);
    }
  }
  if (new Set(entries.map(e=>e.id)).size!==manifest.count || new Set(entries.map(e=>e.comment)).size!==manifest.count) {
    throw new Error('Mục worldbook tải xuống bị trùng lặp, vui lòng thử lại.');
  }
  return {name:release.name,entries};
}


function helperSettings(data) {
  const value=data?.extensions?.tavern_helper;
  return Array.isArray(value)?Object.fromEntries(value):value || {};
}

function flattenUpdateScripts(rows) {
  return rows.flatMap(row=>row?.type==='folder'?flattenUpdateScripts(row.scripts || []):[row]);
}

function officialScript(local,specs) {
  const exact=specs.find(spec=>spec.id===local.id);
  if(exact) return exact;
  // Khi trợ lý nhập từng mục riêng lẻ sẽ cấp lại ID. Chỉ nhận diện câu lệnh khởi chạy của chính thẻ này.
  return specs.find(spec=>spec.name===local.name && (
    local.content?.includes("runJinyongScript('"+spec.name+"',") ||
    (spec.name==='mvu' && /^import ['"]https:\/\/[^'"]+\/MagicalAstrogy\/MagVarUpdate@/.test(local.content || ''))));
}

function mergeUpdateScripts(rows,specs,contents,retired=[]) {
  const seen=new Set();
  function merge(list) {
    return list.flatMap(row=>{
      if(row.type==='folder') return [{...row,scripts:merge(row.scripts || [])}];
      const spec=officialScript(row,specs);
      if(!spec) return retired.includes(row.id)?[]:[row];
      if(seen.has(spec.id)) return [];
      seen.add(spec.id);
      return [{...row,name:spec.name,id:spec.id,content:contents.get(spec.id),info:spec.info ?? row.info}];
    });
  }
  const next=merge(rows);
  for(const spec of specs) if(!seen.has(spec.id)) next.push({type:'script',name:spec.name,id:spec.id,
    enabled:spec.enabled!==false,content:contents.get(spec.id),info:spec.info || '',button:spec.button,
    data:spec.data || {},export_with:spec.export_with});
  return next;
}

function mergeUpdateRegexes(rows,specs,retired=[]) {
  const pending=new Map(specs.map(spec=>[spec.id,spec]));
  const next=rows.flatMap(row=>{
    const spec=pending.get(row.id);
    if(!spec) return retired.includes(row.id)?[]:[row];
    pending.delete(spec.id);
    return [{...row,...spec,disabled:row.disabled ?? spec.disabled}];
  });
  return next.concat([...pending.values()]);
}

function sameUpdateField(a,b) {
  if(a===b) return true;
  if(a==null || b==null || typeof a!=='object' || typeof b!=='object') return false;
  const keys=Object.keys(a);
  return keys.length===Object.keys(b).length && keys.every(k=>Object.hasOwn(b,k) && sameUpdateField(a[k],b[k]));
}

function mergeBookRows(current,baseline,published,original=false) {
  const id=original?'id':'uid', skip=new Set(original?['id','enabled']:['uid','disable','displayIndex']);
  const old=new Map(baseline.map(e=>[e.comment,e])), incoming=new Map(published.map(e=>[e.comment,e]));
  const known=new Set(current.map(e=>e.comment)), used=new Set(current.map(e=>Number(e[id])));
  let free=Math.max(-1,...used)+1,changed=false,added=0,updated=0,kept=0,removed=0;
  const same=(a,b)=>typeof a==='string' && typeof b==='string'?a===b || a.replace(/\r\n/g,'\n')===b.replace(/\r\n/g,'\n'):sameUpdateField(a,b);
  function fields(target,prior,next,ignore) {
    let out=target,custom=false;
    for(const key of new Set([...Object.keys(prior),...Object.keys(next)])) {
      if(ignore.has(key) || same(prior[key],next[key])) continue;
      if(!same(target[key],prior[key])) {if(!same(target[key],next[key])) custom=true;continue;}
      if(out===target) out={...target};
      if(Object.hasOwn(next,key)) out[key]=next[key];else delete out[key];
    }
    return [out,custom];
  }
  const rows=current.flatMap(row=>{
    const prior=old.get(row.comment),next=incoming.get(row.comment);
    if(!prior) return [row];
    if(!next) {
      if(Object.keys(row).some(key=>!skip.has(key) && !same(row[key],prior[key]))) {kept++;return [row];}
      changed=true;removed++;return [];
    }
    const ignore=original?new Set([...skip,'extensions']):skip;
    let [out,custom]=fields(row,prior,next,ignore);
    if(original && next.extensions) {
      const oldExt=row.extensions || {};
      const [ext,customExt]=fields(oldExt,prior.extensions || {},next.extensions,new Set(['display_index']));
      if(ext!==oldExt) out={...out,extensions:ext};
      custom ||= customExt;
    }
    if(out!==row) {changed=true;updated++;}
    if(custom) kept++;
    return [out];
  });
  for(const next of published) {
    if(known.has(next.comment) || old.has(next.comment)) continue;
    const uid=used.has(Number(next[id]))?free++:Number(next[id]);
    used.add(uid);free=Math.max(free,uid+1);
    rows.push({...next,[id]:uid});added++;changed=true;
  }
  return {rows,changed,added,updated,kept,removed};
}

function mergeJinyongWorld(current,baseline,target,convert) {
  const official=convert(structuredClone(target));
  const old=baseline?convert(structuredClone(baseline)):{entries:{}};
  const diff=mergeBookRows(Object.values(current.entries || {}),Object.values(old.entries),Object.values(official.entries));
  let value=current;
  if(diff.changed) value={...current,entries:Object.fromEntries(diff.rows.map(e=>[e.uid,e]))};
  if(Array.isArray(current.originalData?.entries)) {
    const original=mergeBookRows(current.originalData.entries,baseline?.entries || [],target.entries,true);
    const native=new Map(diff.rows.map(e=>[e.comment,e]));
    // Khi xuất ra sẽ kế thừa UID, trạng thái bật tắt và nội dung hiện tại của mục thực tế trong tửu quán, bao gồm cả phần sửa đổi của người chơi trên giao diện.
    const originalRows=original.rows.map(e=>{
      const row=native.get(e.comment);
      if(!row) return e;
      if(e.id===row.uid && e.enabled===!row.disable && e.content===row.content) return e;
      return {...e,id:row.uid,enabled:!row.disable,content:row.content};
    });
    if(original.changed || originalRows.some((e,i)=>e!==original.rows[i])) value={...value,originalData:{...current.originalData,entries:originalRows}};
  }
  return {value,added:diff.added,updated:diff.updated,kept:diff.kept,removed:diff.removed};
}



function cardEdition(data) {
  const stamp=data?.extensions?.jinyong_release;
  if(JY_VERSION_PATTERN.test(stamp?.version || '')) return stamp.version;
  const raw=data?.character_version;
  return (Array.isArray(raw)?raw:[raw]).find(v=>typeof v==='string' && JY_VERSION_PATTERN.test(v)) || '';
}

function previousBookEdition(data) {
  const saved=data?.extensions?.jinyong_release?.worldVersion;
  if(JY_VERSION_PATTERN.test(saved || '')) return saved;
  const opening=flattenUpdateScripts(helperSettings(data).scripts || []).find(row=>row.name==='Tạo nhân vật mở đầu Kim Dung');
  const match=opening?.content?.match(/^const JINYONG_RELEASE = (.+);$/m);
  if(match) {
    try {const v=JSON.parse(match[1]).version;if(JY_VERSION_PATTERN.test(v)) return v;} catch {}
  }
  return '';
}

async function latestJinyongRelease(request,subtle,rootsFor=jinyongRoots) {
  const stamp=Date.now();
  const replies=await Promise.allSettled(rootsFor('main').map(async root=>{
    const response=await request(root+'channels.json?t='+stamp,{cache:'no-store',signal:AbortSignal.timeout(8000)});
    if(!response.ok) throw new Error();
    const channel=await response.json();
    if(channel.product!==JY_UPDATE_PRODUCT || channel.format!==1 || !JY_VERSION_PATTERN.test(channel.stable) || !JY_DIGEST_PATTERN.test(channel.sha256)) throw new Error();
    return channel;
  }));
  const channels=replies.filter(r=>r.status==='fulfilled').map(r=>r.value);
  if(!channels.length) throw new Error('Tạm thời không thể lấy phiên bản mới nhất, vui lòng kiểm tra mạng rồi thử lại.');
  channels.sort((a,b)=>compareJinyongVersions(b.stable,a.stable));
  const chosen=channels[0],roots=rootsFor('jinyong-v'+chosen.stable);
  const release=await readJinyongFile(roots,'update/manifest.json',request,subtle,{digest:chosen.sha256});
  if(release.format!==1 || release.product!==JY_UPDATE_PRODUCT || release.version!==chosen.stable ||
     !release.scripts?.length || !Array.isArray(release.regexes) || !Array.isArray(release.notes) ||
     release.world?.name!=='Kim Dung Thập Ngũ Bộ MVU丨AvarsiSkull Dịch' || !JY_VERSION_PATTERN.test(release.world.version) ||
     !Number.isInteger(release.world.count) || release.world.count<1 || !JY_DIGEST_PATTERN.test(release.world.sha256) ||
     release.scripts.some(s=>!s.name || !/^[0-9a-f-]{36}$/.test(s.id) || !JY_DIGEST_PATTERN.test(s.sha256)) ||
     new Set(release.scripts.map(s=>s.id)).size!==release.scripts.length) throw new Error('Danh sách phát hành không khớp với phiên bản, vui lòng kiểm tra lại.');
  return release;
}

function createJinyongUpdater({hostWindow,context,listBooks,rootsFor=jinyongRoots,onChange=()=>{},isEditing=()=>false,chatSurface}) {
  const request=hostWindow.fetch.bind(hostWindow),subtle=hostWindow.crypto?.subtle;
  const current=()=>{const ctx=context();return ctx?.characters?.[ctx.characterId];};
  const card=current(),avatar=card?.avatar;
  let currentVersion=cardEdition(card?.data),latest=null,checking=null,installing=null,stopped=false,needsRefresh=false;
  let state={phase:'idle',current:currentVersion,latest:'',upToDate:false,note:'',notes:[],changes:[]};
  const update=(phase,values={})=>{state={...state,phase,...values};if(!stopped) onChange(state);};
  function guard(write=false) {
    const ctx=context();
    if(stopped || !avatar || current()?.avatar!==avatar || ctx?.groupId) throw new Error('Vui lòng quay lại thẻ nhân vật «Kim Dung Giang Hồ» này rồi mới thao tác.');
    if(write && ((typeof ctx.isGenerating==='function' && ctx.isGenerating()) || isEditing())) throw new Error('Vui lòng kết thúc phản hồi hiện tại hoặc chỉnh sửa tầng trước khi cài đặt bản cập nhật.');
    return ctx;
  }
  async function post(path,payload) {
    const response=await request('/api/'+path,{method:'POST',headers:context().getRequestHeaders(),body:JSON.stringify(payload)});
    if(!response.ok) throw new Error('Tửu quán chưa hoàn thành đọc/ghi (HTTP '+response.status+'), có thể thử lại.');
    return response;
  }
  const readCard=async()=>(await (await post('characters/get',{avatar_url:avatar})).json()).data;
  const readBook=async name=>await (await post('worldinfo/get',{name})).json();
  function after(prior,work) {
    return Promise.resolve(prior).then(work).catch(error=>{
      update('error',{note:error?.message || 'Thao tác chưa hoàn thành, có thể thử lại.'});
      return false;
    });
  }
  async function metadata(data,release,verify=false) {
    const rows=flattenUpdateScripts(helperSettings(data).scripts || []), regexes=data.extensions?.regex_scripts || [];
    const missing=[];
    for(const spec of release.scripts) {
      const row=rows.find(r=>officialScript(r,[spec]));
      if(!row || (verify && (row.id!==spec.id || typeof row.content!=='string' ||
          await jinyongSHA256(row.content.replace(/\r\n/g,'\n'),subtle)!==spec.sha256))) missing.push(spec.name);
    }
    for(const spec of release.regexes) {
      const row=regexes.find(r=>r.id===spec.id);
      if(!row || (verify && Object.keys(spec).some(k=>k!=='disabled' && !sameUpdateField(spec[k],row[k])))) missing.push(spec.scriptName);
    }
    return missing;
  }
  async function inspect() {
    guard();
    latest=null;
    update('checking',{note:'Đang kiểm tra phiên bản mới…'});
    latest=await latestJinyongRelease(request,subtle,rootsFor);
    guard();const data=needsRefresh?await readCard():current().data;
    currentVersion=cardEdition(data) || currentVersion;
    const order=currentVersion?compareJinyongVersions(latest.version,currentVersion):1;
    const missing=await metadata(data,latest,order===0);
    const available=order>0 || (order===0 && missing.length>0);
    update(available?'available':needsRefresh?'installed':'current',{
      current:currentVersion,latest:latest.version,upToDate:!available,notes:latest.notes,changes:missing,
      note:order>0?'Có phiên bản mới để cài đặt.':order<0?'Phiên bản hiện tại cao hơn phiên bản đã phát hành.':missing.length?'Bản này có thành phần có thể bổ sung.':
        needsRefresh?'Bản cập nhật đã được lưu, làm mới tửu quán để có hiệu lực.':'Đã là phiên bản mới nhất.',
    });
    return true;
  }
  function check() {
    // Khi nhấn kiểm tra lúc đang cài đặt, sẽ kiểm tra một lần sau khi ghi đĩa kết thúc. Nhấn liên tục dùng chung một yêu cầu.
    if(!checking) checking=after(installing,inspect).finally(()=>{checking=null;});
    return checking;
  }

  async function loadContents(data,release) {
    const scripts=flattenUpdateScripts(helperSettings(data).scripts || []),contents=new Map();
    const roots=rootsFor('jinyong-v'+release.version);
    let count=0;
    for(let index=0;index<release.scripts.length;index+=3) {
      const batch=await Promise.allSettled(release.scripts.slice(index,index+3).map(async spec=>{
        const row=scripts.find(s=>officialScript(s,[spec])), local=row?.content?.replace(/\r\n/g,'\n');
        const text=typeof local==='string' && await jinyongSHA256(local,subtle)===spec.sha256?local:
          await readJinyongFile(roots,'update/scripts/'+spec.id+'.js',request,subtle,{digest:spec.sha256,json:false});
        contents.set(spec.id,text);
        update('installing',{note:'Đang đối chiếu kịch bản nhân vật '+(++count)+' / '+release.scripts.length+'…'});
      }));
      for(const result of batch) if(result.status==='rejected') throw result.reason;
      guard(true);
    }
    return contents;
  }
  function loadEdition(version,details={}) {
    return downloadJinyongWorldbook({name:'Kim Dung Thập Ngũ Bộ MVU丨AvarsiSkull Dịch',version,count:details.count,digest:details.sha256,
      roots:rootsFor('jinyong-v'+version).map(s=>s+'worldbook/')},request,subtle,note=>update('installing',{note}));
  }
  const recognizable=book=>{
    const rows=Object.values(book?.entries || {});
    return ['Hệ thống võ học Kim Dung','[initvar] Khởi tạo biến'].every(name=>rows.some(e=>(e.comment || e.name)===name));
  };
  async function syncWorld(data,release) {
    const ctx=guard(true),wanted=release.world,previous=previousBookEdition(data),names=listBooks();
    const bound=data.extensions?.world;
    let name=wanted.name;
    if(bound && bound!==name && names.includes(bound) && recognizable(await readBook(bound))) name=bound;
    const exists=names.includes(name), embedded=data.character_book;
    const embeddedOurs=embedded?.name===wanted.name && recognizable(embedded);
    // Worldbook chưa thay đổi sẽ không tải lại, cũng không chạm vào trạng thái bật của người chơi.
    if(exists && previous===wanted.version) {
      if(!recognizable(await readBook(name))) throw new Error('Đã có worldbook cùng tên không khớp với worldbook Kim Dung, vui lòng đổi tên nó trước rồi thử lại.');
      return {name,added:0,updated:0,kept:0};
    }
    const target=await loadEdition(wanted.version,wanted);
    const baseline=(exists || embeddedOurs) && previous?(previous===wanted.version?target:await loadEdition(previous)):null;
    guard(true);
    let result,before,undo;
    if(exists || listBooks().includes(name)) {
      before=await readBook(name);
      if(!recognizable(before)) throw new Error('Đã có worldbook cùng tên không khớp với worldbook Kim Dung, vui lòng đổi tên nó trước rồi thử lại.');
      result=mergeJinyongWorld(before,baseline,target,book=>ctx.convertCharacterBook(book));
      if(result.value===before) result.value=null;
    } else {
      result={value:ctx.convertCharacterBook(structuredClone(target)),added:target.entries.length,updated:0,kept:0};
    }
    if(result.value) {
      guard(true);
      update('installing',{note:'Đang lưu worldbook và đối chiếu mục…'});
      const written=result.value;
      if(before) undo=async()=>{
        const disk=await readBook(name);
        if(sameUpdateField(disk,written) || sameUpdateField(disk,before)) await ctx.saveWorldInfo(name,before,true);
      };
      try {
        await ctx.saveWorldInfo(name,written,true);
        await ctx.updateWorldInfoList();
        const disk=await readBook(name);
        for(const [uid,row] of Object.entries(written.entries)) {
          const actual=disk.entries?.[uid],prior=before?.entries?.[uid];
          if(!actual || row.content!==actual.content || Object.keys(row).some(k=>!sameUpdateField(prior?.[k],row[k]) && !sameUpdateField(row[k],actual[k])))
            throw new Error('Worldbook chưa được ghi đầy đủ, có thể thử lại để tiếp tục cập nhật.');
        }
        if(Object.keys(before?.entries || {}).some(id=>!Object.hasOwn(written.entries,id) && Object.hasOwn(disk.entries,id)))
          throw new Error('Các mục worldbook chưa đồng bộ xong, vui lòng thử lại.');
      } catch(error) {await undo?.();throw error;}
    }
    if(embeddedOurs) {
      const embeddedRows=mergeBookRows(embedded.entries,baseline?.entries || [],target.entries,true);
      if(embeddedRows.changed) result.embedded={...embedded,entries:embeddedRows.rows};
    }
    return {...result,value:undefined,name,undo};
  }

  async function write() {
    guard(true);
    const before=await readCard();
    if(!before) throw new Error('Không thể đọc thẻ nhân vật hiện tại.');
    const release=latest,actual=cardEdition(before);
    if(actual && compareJinyongVersions(actual,release.version)>0) throw new Error('Phiên bản thẻ hiện tại mới hơn, vui lòng kiểm tra lại.');
    if(actual===release.version && !(await metadata(before,release,true)).length) {
      if(currentVersion===actual) return inspect();
      currentVersion=actual;needsRefresh=true;
      update('installed',{current:actual,upToDate:true,note:'Phiên bản mới đã được ghi vào thẻ nhân vật này. Làm mới tửu quán là có thể sử dụng.',changes:[]});
      return true;
    }
    update('installing',{note:'Đang chuẩn bị tệp cập nhật…'});
    const contents=await loadContents(before,release);
    const world=await syncWorld(before,release);
    try {
      await saveCard(release,actual,contents,world);
    } catch(error) {
      // Có thể chỉ mất phản hồi từ máy chủ lưu trữ. Chỉ hoàn tác bước trước khi phiên bản chưa được gửi, tránh ghi đè worldbook mới ghi ở cửa sổ khác.
      const disk=await readCard();
      if(cardEdition(disk)!==release.version) {await world.undo?.();throw error;}
      if(disk.extensions?.jinyong_release?.product!==JY_UPDATE_PRODUCT || (await metadata(disk,release,true)).length) throw error;
    }
    currentVersion=release.version;needsRefresh=true;
    // Đồng bộ bộ nhớ đệm máy chủ lưu trữ. Việc tải lại do người chơi nhấn, tránh làm gián đoạn việc đọc hoặc nhập liệu lượt này.
    if(!stopped && current()?.avatar===avatar) {
      try {await context().getOneCharacter?.(avatar);} catch { /* Khi người chơi làm mới sẽ tải nội dung đã đối chiếu từ ổ đĩa. */ }
    }
    update('installed',{current:release.version,upToDate:true,note:'Bản cập nhật đã được lưu, làm mới tửu quán để có hiệu lực.',
      changes:['Kịch bản nhân vật '+release.scripts.length+' mục','Regex tầng '+release.regexes.length+' điều',
        'Worldbook thêm mới '+world.added+' điều, cập nhật '+world.updated+' điều'+(world.kept?', giữ lại tự sửa '+world.kept+' điều':'')]});
    return true;
  }
  async function saveCard(release,actual,contents,world) {
    // Trước khi gửi đọc lại nhân vật một lần nữa, hợp nhất các công tắc cá nhân và tiện ích mở rộng khác thay đổi trong lúc tải.
    guard(true);const fresh=await readCard();guard(true);
    if(cardEdition(fresh)!==actual) throw new Error('Phiên bản nhân vật đã thay đổi ở cửa sổ khác, vui lòng kiểm tra lại.');
    const ext=fresh.extensions || {},helper=helperSettings(fresh),oldStamp=ext.jinyong_release || {};
    const ids=release.scripts.map(x=>x.id),regexIds=release.regexes.map(x=>x.id);
    const scripts=mergeUpdateScripts(helper.scripts || [],release.scripts,contents,(oldStamp.scripts || []).filter(id=>!ids.includes(id)));
    const regexes=mergeUpdateRegexes(ext.regex_scripts || [],release.regexes,(oldStamp.regexes || []).filter(id=>!regexIds.includes(id)));
    const stamp={product:JY_UPDATE_PRODUCT,version:release.version,worldVersion:release.world.version,scripts:ids,regexes:regexIds};
    const helperPatch=Array.isArray(ext.tavern_helper)?Object.entries({...helper,scripts}):{scripts};
    const patch={character_version:release.version,extensions:{tavern_helper:helperPatch,regex_scripts:regexes,jinyong_release:stamp}};
    if(!ext.world) patch.extensions.world=world.name;
    if(world.embedded) patch.character_book=world.embedded;
    update('installing',{note:'Đang lưu kịch bản và regex chính văn…'});
    guard(true);await post('characters/merge-attributes',{avatar,data:patch});
    const disk=await readCard();
    const saved=flattenUpdateScripts(helperSettings(disk).scripts || []);
    if(cardEdition(disk)!==release.version || !sameUpdateField(disk.extensions?.jinyong_release,stamp) ||
       !release.scripts.every(x=>saved.some(s=>s.id===x.id && s.content===contents.get(x.id))) ||
       !sameUpdateField(disk.extensions?.regex_scripts,regexes)) throw new Error('Không thể đối chiếu thẻ nhân vật sau khi ghi, vui lòng thử lại.');
  }
  function install() {
    if(installing) return installing;
    const pendingCheck=checking;
    installing=after(pendingCheck,async result=>{
      if(pendingCheck && !result) return false;
      if(!latest) await inspect();
      if(state.upToDate) return true;
      guard(true);
      update('installing',{note:'Đang chuẩn bị cập nhật…'});
      const locks=hostWindow.navigator?.locks;
      return locks?locks.request('jinyong-update:'+avatar,write):write();
    }).finally(()=>{installing=null;});
    return installing;
  }
  function refresh() {
    try {
      guard(true);
      const surface=chatSurface?.() || hostWindow.document?.querySelector('body > #sheld');
      if(surface?.querySelector('#send_textarea')?.value?.trim()) throw new Error('Ô nhập vẫn còn bản nháp, vui lòng lưu hoặc gửi trước rồi mới làm mới tửu quán.');
      hostWindow.location.reload();
    } catch(error) {update('installed',{note:error.message});}
  }
  return {status:()=>state,check,install,refresh,stop:()=>{stopped=true;}};
}


function installCardUpdater({hostWindow,chatSurface,events,on,cleanup,shared,expose}) {
  const doc=hostWindow?.document;
  if(!doc?.body) return;
  const context=()=>hostWindow.SillyTavern?.getContext?.();
  const live=context(),card=live?.characters?.[live.characterId];
  if(!card?.avatar || shared.cardUpdater?.avatar===card.avatar || !(card.data?.extensions?.jinyong_release?.product===JY_UPDATE_PRODUCT ||
      flattenUpdateScripts(helperSettings(card.data).scripts || []).some(s=>s.name==='Tạo nhân vật mở đầu Kim Dung'))) return;
  const entries=new Set(),frames=new Map();
  let checkRequest,installRequest,timer,stopped=false;
  const node=(d,tag,text)=>{const el=d.createElement(tag);if(text!=null) el.textContent=text;return el;};
  const setText=(el,text)=>{if(el.textContent!==text) el.textContent=text;};
  const service=createJinyongUpdater({hostWindow,context,chatSurface,listBooks:()=>{
    if(typeof getWorldbookNames!=='function') throw new Error('Vui lòng đợi trợ lý tửu quán tải xong danh sách worldbook rồi thử lại.');
    return getWorldbookNames();
  },
    isEditing:()=>{const area=chatSurface();const stop=area?.querySelector('#mes_stop');
      return !!area?.querySelector('.mes_edit_textarea,.edit_textarea') || !!(stop && !stop.hidden && hostWindow.getComputedStyle(stop).display!=='none');},onChange:paint});

  function checkNow() {
    if(!checkRequest) {
      checkRequest=service.check().finally(()=>{checkRequest=null;paint();});
      paint();
    }
    return checkRequest;
  }
  function installNow() {
    if(!installRequest) {
      installRequest=service.install().finally(()=>{installRequest=null;paint();});
      paint();
    }
    return installRequest;
  }
  function paint() {
    if(stopped) return;
    const s=service.status(),busy=!s.upToDate && (!!installRequest || s.phase==='installing');
    const version=[s.current?'Hiện tại v'+s.current:'',s.latest?'Mới nhất v'+s.latest:''].filter(Boolean).join(' · ');
    const action=s.upToDate?(s.latest && compareJinyongVersions(s.current,s.latest)>0?'Phiên bản hiện tại mới hơn':'Đã là bản mới nhất'):
      busy?'Đang cập nhật…':s.phase==='error'?'Thử cập nhật lại':s.phase==='available'?(s.latest===s.current?'Bổ sung thành phần bản này':'Cập nhật lên v'+s.latest):'Cập nhật';
    for(const item of entries) {
      if(!item.root.isConnected || item.frame && (!item.frame.isConnected || item.frame.contentDocument!==item.root.ownerDocument)) {entries.delete(item);continue;}
      setText(item.label,action);
      item.apply.disabled=s.upToDate || busy;
      item.apply.dataset.current=String(s.upToDate);
      item.apply.setAttribute('aria-busy',String(busy));
      item.apply.title=[version,s.note].filter(Boolean).join('\n');
      if(item.check) {
        item.check.setAttribute('aria-busy',String(!!checkRequest || s.phase==='checking'));
        setText(item.version,version);
        const notes=s.phase==='available'?s.notes.join('\n'):'';
        setText(item.notes,notes);item.notes.hidden=!notes;
      }
      const message=s.phase==='installing' && checkRequest?s.note+' Sau khi cài đặt sẽ kiểm tra phiên bản mới.':s.note;
      const show=!!message && (item.check || ['error','installing','installed'].includes(s.phase) || busy);
      setText(item.status,show?message:'');item.status.hidden=!show;
    }
  }

  const css=[
    '[data-jy-release-entry] .jy-release-actions{display:flex;gap:.55em;align-items:center;flex-wrap:wrap}',
    '[data-jy-release-entry="home"] .jy-release-actions>button{width:100%}',
    '[data-jy-release-entry="greeting"]{display:inline-block;vertical-align:middle;margin:.35em}',
    '[data-jy-release-entry="greeting"] button{padding:.34em .7em;color:var(--SmartThemeBodyColor,inherit);font:inherit;border:1px solid #95805a;border-radius:3px;background:transparent;cursor:pointer}',
    '[data-jy-release-entry] button[data-current="true"]:disabled{opacity:.45!important;filter:saturate(.55);cursor:default}',
    '[data-jy-release-entry] button[aria-busy="true"]{cursor:progress}',
    '[data-jy-release-entry] .jy-release-spinner{display:none;width:.85em;height:.85em;box-sizing:border-box;border:.13em solid currentColor;border-right-color:transparent;border-radius:50%;margin-inline-end:.45em;vertical-align:-.08em}',
    '[data-jy-release-entry] [aria-busy="true"]>.jy-release-spinner{display:inline-block;animation:jy-release-spin .75s linear infinite}',
    '[data-jy-release-entry] .jy-release-status,[data-jy-release-entry] .jy-release-notes{display:block;margin:.4em 0 0;font-size:.85em;line-height:1.45;overflow-wrap:anywhere;white-space:pre-line}',
    '[data-jy-release-entry] [hidden]{display:none!important}@keyframes jy-release-spin{to{transform:rotate(1turn)}}',
    '@media(prefers-reduced-motion:reduce){[data-jy-release-entry] [aria-busy="true"]>.jy-release-spinner{animation:none}}'
  ].join('\n');
  function entry(target,kind,frame=null) {
    if(!target || target.querySelector(':scope > [data-jy-release-entry]')) return;
    const d=target.ownerDocument,settings=kind==='settings';
    const root=node(d,settings?'section':'div'),actions=node(d,'div'),status=node(d,'small');
    root.dataset.jyReleaseEntry=kind;
    if(!d.getElementById('jy-release-style')) {
      const style=node(d,'style',css);style.id='jy-release-style';d.head.append(style);
    }
    actions.className='jy-release-actions';status.className='jy-release-status';
    status.setAttribute('role','status');status.setAttribute('aria-live','polite');
    function button(text,action) {
      const b=node(d,'button'),spin=node(d,'span');
      b.type='button';b.className=settings?'bronze-btn':kind==='home'?'utility':'';
      spin.className='jy-release-spinner';spin.setAttribute('aria-hidden','true');
      b.append(spin,node(d,'span',text));b.addEventListener('click',action);actions.append(b);
      return b;
    }
    let check,version,notes;
    if(settings) {
      root.className='card';
      const head=node(d,'div'),title=node(d,'h2','Phiên bản thẻ nhân vật');
      head.className='section-head';title.className='section-title';version=node(d,'small');
      head.append(title,version);root.append(head);
      check=button('Kiểm tra phiên bản mới',checkNow);check.dataset.jyUpdateCheck='';
      notes=node(d,'small');notes.className='jy-release-notes';
    }
    const apply=button('Cập nhật',installNow);apply.dataset.jyUpdateInstall='';apply.dataset.jyUpdateOpen='';
    root.append(actions,status);if(notes) root.append(notes);
    target.append(root);entries.add({root,frame,apply,label:apply.lastElementChild,check,version,notes,status});paint();
  }
  function bindFrame(frame) {
    let record=frames.get(frame);
    if(!record) {
      record={ready:()=>bindFrame(frame)};frames.set(frame,record);
      frame.addEventListener('load',record.ready);
    }
    let d;try {d=frame.contentDocument;} catch {return;}
    const status=frame.id==='jinyong-mvu-handbook';
    const main=d?.getElementById(status?'page':'main');
    if(!main || main===record.main) return;
    record.observer?.disconnect();record.main=main;
    function render() {
      if(status) {
        if(main.dataset.current==='Cài đặt') entry(main.querySelector('.page-stack'),'settings',frame);
      } else entry(main.querySelector('.cover-actions,section.record'),'home',frame);
    }
    record.observer=new hostWindow.MutationObserver(render);record.observer.observe(main,{childList:true});render();
  }
  const selectors='iframe[data-jy-opening-home],dialog.jinyong-opening-dialog iframe,iframe#jinyong-mvu-handbook';
  function scan() {
    if(stopped) return;
    for(const [f,r] of frames) if(!f.isConnected) {
      r.observer?.disconnect();f.removeEventListener('load',r.ready);frames.delete(f);
    }
    doc.querySelectorAll(selectors).forEach(bindFrame);
    const launcher=chatSurface()?.querySelector('[data-jy-opening-launcher]');
    if(launcher && !launcher.hidden && !launcher.parentElement.querySelector('iframe[data-jy-opening-home]')) entry(launcher.parentElement,'greeting');
    else launcher?.parentElement?.querySelector(':scope > [data-jy-release-entry="greeting"]')?.remove();
  }
  function later() {clearTimeout(timer);timer=setTimeout(scan,35);}
  const observer=new hostWindow.MutationObserver(changes=>{
    for(const change of changes) for(const added of [...change.addedNodes,...change.removedNodes]) {
      if(added.nodeType===1 && (added.matches('iframe,dialog,[data-jy-opening-launcher],.mes') || added.querySelector?.('iframe,[data-jy-opening-launcher]'))) {later();return;}
    }
  });
  observer.observe(doc.body,{childList:true,subtree:true});
  for(const key of ['CHAT_CHANGED','CHARACTER_MESSAGE_RENDERED','MORE_MESSAGES_LOADED']) on(events[key],later);
  expose('cardUpdater',{...service,open:installNow,avatar:card.avatar});
  cleanup.push(()=>{
    stopped=true;service.stop();observer.disconnect();clearTimeout(timer);
    for(const [f,r] of frames) {r.observer?.disconnect();f.removeEventListener('load',r.ready);}
    for(const item of entries) {
      item.root.ownerDocument.getElementById('jy-release-style')?.remove();
      item.root.remove();
    }
    doc.getElementById('jy-release-style')?.remove();
    entries.clear();frames.clear();
  });
  scan();void checkNow();
}

// Trợ lý tửu quán tạo iframe độc lập cho mỗi kịch bản, khi chuyển nhân vật sẽ giải phóng toàn bộ bộ lắng nghe cùng lúc.
function runJinyongScript(name, install, needsMvu=true) {
  $(() => {
    const frame=typeof window==='undefined'?null:window.frameElement;
    const hostWindow=typeof window==='undefined'?null:window.parent;
    const doc=hostWindow?.document;
    // Ngăn kéo cài đặt hình nền của tửu quán có thể chứa một bản xem trước trò chuyện cùng ID.
    const chatSurface=()=>doc?.querySelector('body > #sheld') || doc?.querySelector('#sheld:not(#top-settings-holder *)') || doc;
    const sharedRoot=hostWindow || globalThis;
    const shared=sharedRoot.__jinyongFifteenScripts ??= {};
    const events=typeof tavern_events==='undefined'?{}:tavern_events;
    const cleanup=[];
    let stopped=false,observer;
    function clear() {
      if (stopped) return;
      stopped=true;
      observer?.disconnect();
      for (const fn of cleanup.reverse()) fn();
    }
    function on(event,handler) {
      if (!event || stopped) return;
      const registration=eventOn(event,handler);
      cleanup.push(()=>{
        if (typeof eventRemoveListener==='function') eventRemoveListener(event,handler);
        else if (typeof registration==='function') registration();
        else registration?.stop?.();
      });
    }
    function expose(key,value) {
      shared[key]=value;
      cleanup.push(()=>{if(shared[key]===value) delete shared[key];});
    }
    if (frame && hostWindow?.MutationObserver) {
      observer=new hostWindow.MutationObserver(()=>{if (!frame.isConnected) clear();});
      observer.observe(hostWindow.document.body,{childList:true,subtree:true});
    }
    if (typeof window!=='undefined') window.addEventListener('pagehide',e=>{if (!e.persisted) clear();},{once:true});
    async function start() {
      if (needsMvu) await waitGlobalInitialized('Mvu');
      if (stopped || (frame && !frame.isConnected)) return;
      const mvu=needsMvu?Mvu:null;
      const scope=id=>({type:'message',message_id:id});
      function readRawFloor(id) {
        const target=scope(id);
        if (mvu) return mvu.getMvuData(target);
        if (typeof getVariables==='function') return getVariables(target);
        if (typeof Mvu!=='undefined') return Mvu.getMvuData(target);
        throw new Error('Biến tầng của trợ lý tửu quán chưa sẵn sàng, vui lòng lưu lại sau.');
      }
      function readFloor(id) {
        try {
          const row=readRawFloor(id);
          return row?.stat_data?.['Nhân vật chính'] && row.stat_data['Thời không']?row:null;
        } catch {return null;}
      }
      function writeFloor(id,value) {
        const target=scope(id);
        if (mvu) return mvu.replaceMvuData(value,target);
        if (typeof replaceVariables==='function') return replaceVariables(value,target);
        if (typeof Mvu!=='undefined') return Mvu.replaceMvuData(value,target);
        throw new Error('Biến tầng của trợ lý tửu quán chưa sẵn sàng, vui lòng lưu lại sau.');
      }
      const lastMessage=()=>typeof getLastMessageId==='function'?getLastMessageId():-1;
      function latest(last=lastMessage()) {
        for (let id=last;id>=0;id--) {
          const v=readFloor(id);
          if (v) return {id,v};
        }
        return null;
      }
      await install({hostWindow,chatSurface,shared,events,mvu,on,expose,cleanup,readFloor,readRawFloor,writeFloor,lastMessage,latest});
    }
    void start().catch(error=>{clear();console.error(name,error);});
  });
}

function reviseWorldPassages(content, passages) {
  if (typeof content!=='string' || !passages) return content;
  return content.split(/(\r?\n)/).map(line=>passages.get(line) ?? line).join('');
}


runJinyongScript('Cập nhật phiên bản Kim Dung',installCardUpdater,false);
}