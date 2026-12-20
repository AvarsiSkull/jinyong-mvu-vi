{
const JINYONG_CAREER_TEMPLATES = [{"name":"Quan đồ·thiết lập làm quan","content":"\u003cQuan đồ · Thiết lập sĩ hoạn>\nDựa vào thời không của tầng này, chính quyền thực tế trung thành và thân phận đã định để suy diễn đường làm quan. Cùng ở trong một bộ tác phẩm cũng có thể thuộc các triều đình khác nhau. Quan vị ghi chức trách thực tế, quan giai ghi phẩm trật của người thụ nhiệm dưới chế độ của năm đó và chính quyền đó. Khi thi hành phẩm chế thì ghi rõ chính, tòng cùng các bậc thượng, hạ thực có của chế độ đó, khi áp dụng trật tự khác thì dùng theo xưng vị đẳng cấp tương ứng của địa phương. Khi bổ nhiệm hoặc chế độ hiện hành có thể xác định phẩm trật thì viết đầy đủ đẳng cấp. Sai khiển và ký lộc quan đời Tống đối chiếu riêng biệt, khi sai khiển như 「Tri mỗ huyện sự」 nhập hồ sơ riêng thì phẩm trật chờ khảo cứu.\nMới bước vào đường làm quan có thể là sĩ tử ứng tuyển, người chờ bổ nhiệm hoặc người đã có quan thân. Sư hữu dẫn kiến, thư tiến cử, ứng thí, quân công và khảo khóa mỗi thứ đều có thân phận và thời cơ áp dụng riêng. Ghi rõ trước mắt có thể tranh thủ điều gì, cần do ai tiến cử hoặc xét duyệt. Bổ nhiệm phải có hiệu lực trong cốt truyện, lời hứa hẹn và tin đồn chỉ tạo ra cơ hội.\nChức quyền tùy theo chức trách thực thụ và khu vực quản hạt mà định. Quan trung ương lấy quốc hiệu chính quyền ghi rõ phạm vi toàn quốc. Khu vực quản hạt của quan địa phương viết từ cấp lớn nhất thực tế tồn tại dưới quốc gia của chính quyền đó đến địa bàn bản chức quản hạt, tỉnh, lộ, phủ, châu, huyện, trấn tùy theo sự lệ thuộc đương thời mà chọn dùng. Nơi đi tuần tới, nha môn làm việc và địa khu phụ trách ghi chép riêng biệt.\nCấp trên cấp dưới chỉ ghi người thống thuộc trực tiếp. Người đã biết họ tên dùng cùng họ tên trong nhân vật chí nhập sổ, khi mới quen chỉ ghi họ tên, thân phận và quan hệ nhậm chức đã biết được. Nhân vật lưu trữ dùng lại tên gốc. Khi chỉ biết tên quan thì ghi tên quan, chờ họ tên rõ ràng rồi bổ sung. Khi điều nhiệm phải bàn giao ấn tín, phó nhiệm và thay đổi lệ thuộc, sau khi bãi miễn hoặc từ chức có hiệu lực thì gỡ bỏ chức hiện tại. Võ học, môn phái, giao tình riêng tư và bổ nhiệm quan trường đều phát triển theo sự thật của từng mặt.\n\u003c/Quan đồ · Thiết lập sĩ hoạn>","enabled":false,"strategy":{"type":"constant"},"position":{"type":"after_character_definition","order":12},"recursion":{"prevent_incoming":true,"prevent_outgoing":true}},{"name":"[mvu_update]Quan đồ·quy tắc cập nhật biến","content":"Quy tắc cập nhật biến quan đồ\nKhi /Mở quan đồ của tầng này là 「Có」, căn cứ vào bổ nhiệm đã nêu rõ khi mở đầu hoặc bổ miễn đã có hiệu lực trong lượt này để duy trì /Quan đồ. Dùng chung JSONPatch duy nhất của thẻ này để nộp.\n/Quan đồ/Tên quan vị và /Quan đồ/Quan giai đều là văn bản. Cái trước điền tên chức thực tế được bổ nhiệm, cái sau chỉ điền phẩm trật của chính quyền trực thuộc đương thời. Có thể định đến phẩm mấy thì viết đủ, như 「Chính thất phẩm」「Tòng bát phẩm」, khi chế độ chia thêm thượng hạ thì giữ nguyên xưng vị đầy đủ. Khi áp dụng trật tự khác thì ghi đẳng thứ bản chế có thể khảo cứu. Tên chức, tước hiệu, bổng lộc hoặc riêng một tên giai ký lộc đều không đủ để thay thế phẩm trật có thể khảo cứu. Hồ sơ cũ chỉ có tên giai thì đính chính vào lượt có thể xác minh niên đại và phẩm trật của nó. Phẩm trật không có căn cứ tạm để trống. Người chờ bổ nhiệm có thể ghi /Quan đồ/Lộ trình thăng tiến trước.\n/Quan đồ/Địa khu phụ trách là văn bản. Quan địa phương dùng 「／」 viết theo cấp hành chính áp dụng lớn nhất đến địa bàn thuộc chức mình, số tầng tùy theo thời đại và thực quyền. Quan trung ương trực tiếp ghi quốc hiệu trực thuộc, ví dụ 「Đại Tống」.\n/Quan đồ/Cấp trên trực tiếp điền họ tên dùng trong nhân vật chí, /Quan đồ/Tên quan cấp trên trực tiếp điền tên chức. /Quan đồ/Bộ phận trực thuộc ghi cơ quan nhậm chức, /Quan đồ/Địa điểm làm việc ghi quan phủ hoặc nơi đóng trú, /Quan đồ/Giới thiệu địa điểm làm việc ghi chức năng và hoàn cảnh nơi đó.\n/Quan đồ/Cấp dưới trực tiếp là mảng, mỗi người một mục, định dạng là {\"Họ tên\":\"…\",\"Tên quan cấp dưới\":\"…\"}. Thêm mới dùng add vào /Quan đồ/Cấp dưới trực tiếp/-, điều động thì theo dòng replace hoặc remove. Họ tên cấp trên cấp dưới hoàn toàn nhất quán với khóa trong /Nhân vật hoặc /Lưu trữ nhân vật. Khi mới biết được họ tên thì trong cùng lượt add /Nhân vật/\u003cHọ tên> cho người đó, chỉ điền họ tên, tên chức và quan hệ đã biết, Có mặt hay không phán đoán theo thực tế. Nhân vật đã có giữ hồ sơ cũ, trùng tên dùng xưng vị có thể phân biệt hai người trong ván này làm tên hồ sơ ổn định. Cấp trên hoặc thuộc quan chỉ có tên quan thì để trống Họ tên.\nKhi thăng tiến, điều nhiệm đồng bộ xác minh Quan giai, Địa khu phụ trách, Bộ phận trực thuộc, Địa điểm làm việc và cấp trên cấp dưới. Sau khi từ chức hoặc bãi miễn có hiệu lực thì xóa sạch chức hiện tại và hệ thống trực thuộc, có thể giữ lại Lộ trình thăng tiến bước tiếp theo. Tạm thời lên kinh chỉ cập nhật hành trình, đề cử trong cuộc trò chuyện chỉ cập nhật lộ trình. Tuyến đường nhập sĩ do lựa chọn con đường của người chơi quyết định.","enabled":false,"strategy":{"type":"constant"},"position":{"type":"before_character_definition","order":9997},"recursion":{"prevent_incoming":true,"prevent_outgoing":true}}];
const JINYONG_CAREER_REVISIONS = {"Quan đồ · Thiết lập sĩ hoạn":[["Dựa vào thời không của tầng này, chính quyền thực tế trung thành và thân phận đã định để suy diễn đường làm quan. Cùng ở trong một bộ tác phẩm cũng có thể thuộc các triều đình khác nhau. Khi xưng tên chức, phẩm trật, nha môn và khu vực quản hạt, lấy chế độ đương thời của chính quyền đó và bổ nhiệm đã xảy ra trong ván này làm căn cứ.","Dựa vào thời không của tầng này, chính quyền thực tế trung thành và thân phận đã định để suy diễn đường làm quan. Cùng ở trong một bộ tác phẩm cũng có thể thuộc các triều đình khác nhau. Quan vị ghi chức trách thực tế, quan giai ghi phẩm trật của người thụ nhiệm dưới chế độ của năm đó và chính quyền đó. Khi thi hành phẩm chế thì ghi rõ chính, tòng cùng các bậc thượng, hạ thực có của chế độ đó, khi áp dụng trật tự khác thì dùng theo xưng vị đẳng cấp tương ứng của địa phương. Khi bổ nhiệm hoặc chế độ hiện hành có thể xác định phẩm trật thì viết đầy đủ đẳng cấp. Sai khiển và ký lộc quan đời Tống đối chiếu riêng biệt, khi sai khiển như 「Tri mỗ huyện sự」 nhập hồ sơ riêng thì phẩm trật chờ khảo cứu."],["Cấp trên cấp dưới chỉ ghi người thống thuộc trực tiếp. Biết tên quan mà chưa gặp người có thể ghi tên quan trước. Khi điều nhiệm phải bàn giao ấn tín, phó nhiệm và thay đổi lệ thuộc, sau khi bãi miễn hoặc từ chức có hiệu lực thì gỡ bỏ chức hiện tại. Võ học, môn phái, giao tình riêng tư và bổ nhiệm quan trường đều phát triển theo sự thật của từng mặt.","Cấp trên cấp dưới chỉ ghi người thống thuộc trực tiếp. Người đã biết họ tên dùng cùng họ tên trong nhân vật chí nhập sổ, khi mới quen chỉ ghi họ tên, thân phận và quan hệ nhậm chức đã biết được. Nhân vật lưu trữ dùng lại tên gốc. Khi chỉ biết tên quan thì ghi tên quan, chờ họ tên rõ ràng rồi bổ sung. Khi điều nhiệm phải bàn giao ấn tín, phó nhiệm và thay đổi lệ thuộc, sau khi bãi miễn hoặc từ chức có hiệu lực thì gỡ bỏ chức hiện tại. Võ học, môn phái, giao tình riêng tư và bổ nhiệm quan trường đều phát triển theo sự thật của từng mặt."]],"[mvu_update]Quan đồ · Quy tắc cập nhật biến":[["/Quan đồ/Tên quan vị và /Quan đồ/Quan giai là văn bản, lần lượt ghi tên chức chính thức và quan giai, phẩm trật đương thời. Tạm chưa thụ quan để trống, có thể ghi /Quan đồ/Lộ trình thăng tiến trước, ghi điều kiện tuyển thụ, khảo khóa hoặc tiến cử có thể tranh thủ ở bước tiếp theo.","/Quan đồ/Tên quan vị và /Quan đồ/Quan giai đều là văn bản. Cái trước điền tên chức thực tế được bổ nhiệm, cái sau chỉ điền phẩm trật của chính quyền trực thuộc đương thời. Có thể định đến phẩm mấy thì viết đủ, như 「Chính thất phẩm」「Tòng bát phẩm」, khi chế độ chia thêm thượng hạ thì giữ nguyên xưng vị đầy đủ. Khi áp dụng trật tự khác thì ghi đẳng thứ bản chế có thể khảo cứu. Tên chức, tước hiệu, bổng lộc hoặc riêng một tên giai ký lộc đều không đủ để thay thế phẩm trật có thể khảo cứu. Hồ sơ cũ chỉ có tên giai thì đính chính vào lượt có thể xác minh niên đại và phẩm trật của nó. Phẩm trật không có căn cứ tạm để trống. Người chờ bổ nhiệm có thể ghi /Quan đồ/Lộ trình thăng tiến trước."],["/Quan đồ/Cấp trên trực tiếp, /Quan đồ/Tên quan cấp trên trực tiếp lần lượt ghi họ tên, tên chức. /Quan đồ/Bộ phận trực thuộc ghi cơ quan nhậm chức, /Quan đồ/Địa điểm làm việc ghi quan phủ hoặc nơi đóng trú, /Quan đồ/Giới thiệu địa điểm làm việc ghi chức năng và hoàn cảnh nơi đó.","/Quan đồ/Cấp trên trực tiếp điền họ tên dùng trong nhân vật chí, /Quan đồ/Tên quan cấp trên trực tiếp điền tên chức. /Quan đồ/Bộ phận trực thuộc ghi cơ quan nhậm chức, /Quan đồ/Địa điểm làm việc ghi quan phủ hoặc nơi đóng trú, /Quan đồ/Giới thiệu địa điểm làm việc ghi chức năng và hoàn cảnh nơi đó."],["/Quan đồ/Cấp dưới trực tiếp là mảng, mỗi người một mục, định dạng là {\"Họ tên\":\"…\",\"Tên quan cấp dưới\":\"…\"}. Bổ nhiệm thuộc hạ mới dùng add vào /Quan đồ/Cấp dưới trực tiếp/-, điều động thuộc quan đã liệt kê theo dòng tương ứng replace hoặc remove. Chỉ biết tên chức có thể để trống Họ tên.","/Quan đồ/Cấp dưới trực tiếp là mảng, mỗi người một mục, định dạng là {\"Họ tên\":\"…\",\"Tên quan cấp dưới\":\"…\"}. Thêm mới dùng add vào /Quan đồ/Cấp dưới trực tiếp/-, điều động thì theo dòng replace hoặc remove. Họ tên cấp trên cấp dưới hoàn toàn nhất quán với khóa trong /Nhân vật hoặc /Lưu trữ nhân vật. Khi mới biết được họ tên thì trong cùng lượt add /Nhân vật/\u003cHọ tên> cho người đó, chỉ điền họ tên, tên chức và quan hệ đã biết, Có mặt hay không phán đoán theo thực tế. Nhân vật đã có giữ hồ sơ cũ, trùng tên dùng xưng vị có thể phân biệt hai người trong ván này làm tên hồ sơ ổn định. Cấp trên hoặc thuộc quan chỉ có tên quan thì để trống Họ tên."]]};

// Việc ghi tầng trực tiếp lúc mở đầu, nộp MVU và trình sửa biến đều lấy cùng một bản chụp đã ghi làm chuẩn.
function installCareer({hostWindow,mvu,on,events,cleanup,shared,expose}) {
  const context=()=>hostWindow?.SillyTavern?.getContext?.();
  const revisions=new Map(Object.entries(JINYONG_CAREER_REVISIONS).map(([name,lines])=>[name,new Map(lines)]));
  const revise=(name,content)=>reviseWorldPassages(content,revisions.get(name));
  let committed=null, pending=Promise.resolve(), queued=null, stopped=false, timer, lastWarning='';
  const getId=ctx=>ctx?.getCurrentChatId?.() ?? ctx?.chatId ?? '';
  function read() {
    const ctx=context(), chat=getId(ctx);
    if (!chat) return null;
    const actor=ctx.characters?.[ctx.characterId]?.avatar || '';
    let stat;
    for (let i=ctx.chat.length-1;i>=0;i--) {
      const msg=ctx.chat[i], data=msg?.variables?.[msg.swipe_id ?? 0]?.stat_data;
      if (data?.['Nhân vật chính'] && data['Thời không']) {stat=data;break;}
    }
    const flag=stat?.['Mở quan đồ'] ?? 'Không';
    const owner=JSON.stringify([actor,chat]);
    const book=typeof getChatWorldbookName==='function'?getChatWorldbookName('current'):null;
    return {owner,chat,actor,flag,book,data:flag==='Có'?JSON.stringify(stat?.['Quan đồ'] ?? {}):''};
  }
  function same(a,b) {return a?.owner===b?.owner && a?.flag===b?.flag && a?.book===b?.book;}
  function publish(state) {
    committed=state;
    shared.officeHandbook?.set(state?.chat ?? null,state?.flag==='Có');
  }
  expose('currentOffice',()=>committed);
  async function apply(next,externalGuard) {
    function guard() {
      externalGuard?.();
      const live=read();
      if (stopped || live?.owner!==next.owner || live.flag!==next.flag) throw new Error('Cuộc trò chuyện hoặc lộ trình đã chuyển đổi.');
    }
    guard();
    if (!['Có','Không'].includes(next.flag)) throw new Error('Mở quan đồ phải điền 「Có」 hoặc 「Không」.');
    const active=next.flag==='Có';
    let book=next.book;
    if (!book && active) {
      // Dùng định danh trò chuyện có độ dài cố định để đặt tên, giúp việc tạo sách bị gián đoạn có thể thử lại. Trước khi gắn kết lại đối chiếu cuộc trò chuyện hiện tại.
      const bytes=new TextEncoder().encode(next.owner);
      let hash=2166136261;
      for (const byte of bytes) hash=Math.imul(hash^byte,16777619)>>>0;
      const proposed='Kim Dung quan đồ '+String(next.chat).replace(/[<>:"/\\\\|?*]/g,'').slice(-32)+' '+hash.toString(16);
      if (!getWorldbookNames().includes(proposed)) await createWorldbook(proposed,[]);
      guard();
      book=getChatWorldbookName('current') || proposed;
      if (!getChatWorldbookName('current')) await rebindChatWorldbook('current',book);
    }
    if (book) {
      guard();
      const binding=()=>{guard();if (getChatWorldbookName('current')!==book) throw new Error('Worldbook trò chuyện đã chuyển đổi.');};
      binding();
      const primary=typeof getCharWorldbookNames==='function'?getCharWorldbookNames('current')?.primary:null;
      let sources=JINYONG_CAREER_TEMPLATES;
      if (active && primary && getWorldbookNames().includes(primary)) {
        const main=await getWorldbook(primary);
        sources=sources.map(t=>({...t,content:revise(t.name,main.find(e=>e.name===t.name && !e.extra?.jinyongCareerOwner)?.content ?? t.content)}));
      }
      function patch(rows) {
        binding();
        let changed=false;
        const owned=new Set(), sourceByName=new Map(sources.map(t=>[t.name,t]));
        const nextRows=rows.map(row=>{
          if (row.extra?.jinyongCareerOwner!==next.owner || !sourceByName.has(row.name)) return row;
          owned.add(row.name);
          const content=active?revise(row.name,row.content):row.content;
          if (row.enabled===active && row.content===content) return row;
          changed=true;return {...row,enabled:active,content};
        });
        if (active) for (const t of sources) {
          if (owned.has(t.name)) continue;
          // Cùng một worldbook trò chuyện có thể được gắn thủ công cho hai ván. Điều kiện lọc chỉ lấy tầng hợp lệ mới nhất của phản hồi hiện tại trong ván này.
          const ownerTest='chatId === '+JSON.stringify(next.chat)+' && (SillyTavern.characters?.[SillyTavern.characterId]?.avatar || "") === '+JSON.stringify(next.actor);
          const floorTest='SillyTavern.chat.map(m=>m.variables?.[m.swipe_id ?? 0]?.stat_data).findLast(s=>s?.[\'Nhân vật chính\'] && s?.[\'Thời không\'])?.[\'Mở quan đồ\'] === "Có"';
          nextRows.push({...t,enabled:true,content:'@@if '+ownerTest+' && '+floorTest+'\n'+t.content,
            extra:{jinyongCareerOwner:next.owner}});
          changed=true;
        }
        return changed?nextRows:rows;
      }
      const before=await getWorldbook(book);
      if (patch(before)!==before) await updateWorldbookWith(book,patch,{render:'debounced'});
      binding();
    }
    guard();publish({...next,book});lastWarning='';
  }
  function sync(externalGuard) {
    const next=read();
    if (!next) {if (committed) publish(null);return Promise.resolve();}
    if (!queued && same(next,committed)) {
      externalGuard?.();
      if (next.data!==committed.data) {committed=next;shared.refreshStatus?.();}
      return Promise.resolve();
    }
    if (!externalGuard && same(next,queued) && queued) return pending;
    queued=next;
    const run=pending.catch(()=>{}).then(()=>apply(next,externalGuard));
    pending=run.finally(()=>{if (queued===next) queued=null;});
    return pending;
  }
  function observe() {
    if (stopped) return;
    return sync().catch(error=>{
      if (!stopped && error.message!=='Cuộc trò chuyện hoặc lộ trình đã chuyển đổi.' && lastWarning!==error.message) {
        lastWarning=error.message;console.warn('Kim Dung quan đồ',error);
      }
    });
  }
  expose('syncCareer',sync);
  function later() {clearTimeout(timer);timer=setTimeout(observe,50);}
  for (const key of ['CHAT_CHANGED','MESSAGE_SWIPED','MESSAGE_DELETED','MESSAGE_EDITED','MESSAGE_RECEIVED','GENERATION_ENDED']) on(events[key],later);
  on(events.GENERATION_AFTER_COMMANDS,observe);
  function watchMvu(api) {
    if (stopped || !api?.events) return;
    on(api.events.VARIABLE_INITIALIZED,later);on(api.events.VARIABLE_UPDATE_ENDED,later);
  }
  if (mvu || typeof Mvu!=='undefined') watchMvu(mvu || Mvu);
  else if (typeof waitGlobalInitialized==='function') void waitGlobalInitialized('Mvu').then(()=>watchMvu(Mvu)).catch(()=>{});
  // Trình sửa biến tầng của trợ lý lưu trực tiếp vào ổ đĩa, không có sự kiện cập nhật MVU.
  const poll=hostWindow?.setInterval?.(observe,850);
  cleanup.push(()=>{stopped=true;clearTimeout(timer);hostWindow?.clearInterval?.(poll);publish(null);});
  return observe();
}

// Trợ lý tửu quán tạo iframe độc lập cho từng kịch bản, khi chuyển nhân vật sẽ giải phóng bộ lắng nghe cùng lúc.
function runJinyongScript(name, install, needsMvu=true) {
  $(() => {
    const frame=typeof window==='undefined'?null:window.frameElement;
    const hostWindow=typeof window==='undefined'?null:window.parent;
    const doc=hostWindow?.document;
    // Ngăn cài đặt hình nền của tửu quán có thể chứa một bản xem trước trò chuyện cùng ID.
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


runJinyongScript('Kim Dung quan đồ · Nhậm quan',installCareer,false);
}