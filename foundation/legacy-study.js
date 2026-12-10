(()=>{'use strict';
const content=window.physicStudy||{};
function block(a,title='Học sâu · Bản chất và điều kiện',compact=false){let sec=document.createElement(compact?'details':'section');sec.className='study-detail study-legacy';if(compact)sec.open=true;sec.innerHTML=(compact?`<summary>${esc(title)}</summary>`:`<h3>${esc(title)}</h3>`)+`<h3>01 · Hiểu hiện tượng</h3><p>${esc(a.theory)}</p><h3>02 · Nguyên lí và lập luận</h3><p>${esc(a.principle)}</p><h3>03 · Ví dụ minh họa</h3><p>${esc(a.example)}</p><div class="study-warning"><b>04 · Tránh ngộ nhận</b><p>${esc(a.trap)}</p></div>`;return sec}
function attachTheory(){const rows=theoryPlus[ch]||[];document.querySelectorAll('#app .atlasCard').forEach((el,i)=>{const a=content[`${ch}:${i}`];if(!a||el.querySelector('.study-legacy'))return;let div=block(a);let bar=el.querySelector('.bar');if(bar)bar.before(div);else el.append(div);el.dataset.search=(el.dataset.search+' '+[a.theory,a.principle,a.example,a.trap].join(' ')).toLowerCase()});let p=$('app').querySelector('.panel p');if(p)p.textContent='44 chủ đề: kiến thức nền, suy luận, điều kiện áp dụng, ví dụ và bẫy tư duy. Phần mở rộng tự biên soạn theo cấu trúc của Atlas cũ; lý thuyết hạt nhân là phần học khái niệm.'}
function topicFor(id,isExtra){let rows=topics[ch]||[],now=rows[j<0?0:j];if(isExtra){if(now&&(groups[T2(ch,now.j)]||[]).includes(id))return now.j;let found=rows.find(t=>(groups[T2(ch,t.j)]||[]).includes(id));return found?.j??now?.j??0}let found=rows.find(t=>t.modelId===id);return now?.modelId===id?now.j:found?.j??now?.j??0}
// Individual notes complement the original explanatory text and never alter a canvas or controls.
const modelDetails={
 molecular:'Đọc đồng thời hai đồ thị: điểm F=0 trùng cực tiểu U, còn nơi |F| lớn ứng với U có độ dốc lớn. Hãy phân biệt giá trị thế năng âm do mốc quy ước với công của lực khi khoảng cách thay đổi.',
 brown:'Mỗi chấm lơ lửng biểu diễn một hạt lớn hơn nhiều phân tử môi trường. Đường gấp khúc là kết quả tổng hợp của nhiều va chạm ngẫu nhiên, không phải hình quỹ đạo của một phân tử.',
 phasecycle:'Theo dõi tỉ lệ các pha trước, trong và sau chuyển pha. Các hạt vẽ chỉ là đại diện; khoảng cách và màu sắc không phải phép đo kích thước phân tử.',
 amorph:'So sánh trật tự xa của mạng tinh thể với cấu trúc chỉ có trật tự cục bộ ở vật vô định hình. Cả hai vẫn là chất rắn; không phải chất vô định hình là chất lỏng đang chảy.',
 heater:'Dòng điện trong mô hình cung cấp năng lượng; nhiệt độ phản ánh lượng nhiệt hữu ích trên tổng nhiệt dung. Độ dốc T–t thay đổi nếu nhiệt dung hoặc hao phí đổi.',
 steam:'Theo dõi ba luồng năng lượng: nhiệt vào, công ra và nhiệt thải. Trong một chu trình, môi chất trở về trạng thái đầu nên không tích lũy nội năng sau mỗi vòng.',
 fridge:'Nguồn công ngoài giúp đưa nhiệt từ phía lạnh sang phía nóng. Tổng nhiệt thải phía nóng gồm nhiệt lấy khỏi vùng lạnh và công cấp vào.',
 freeze:'Quan sát sự thay đổi pha khi lấy nhiệt ra ở nhiệt độ chuyển thể. Không nhầm chiều truyền nhiệt với chiều thay đổi nhiệt độ trong vùng chuyển pha cân bằng.',
 icefunnel:'Hai nhánh minh họa cách phân biệt lượng tan do năng lượng cấp với lượng tan tự nhiên; chênh lệch được dùng trong mô hình đo ảo.',
 boil:'Khi chuyển pha cân bằng, năng lượng hữu ích làm tăng phần hơi chứ không nhất thiết tăng nhiệt độ. Cân trong hình biểu thị đại lượng khối lượng thay đổi.',
 utube:'Dùng hai điểm ở cùng độ cao trong chất lỏng liên thông rồi lần lượt đi lên hoặc đi xuống các mặt thoáng để xác định dấu chênh áp.',
 slanted:'Áp suất thủy tĩnh phụ thuộc độ chênh cao theo phương thẳng đứng chứ không phải chiều dài ống. Khi đổi góc, hình chiếu đứng của cột chất lỏng đổi.',
 pistonforce:'Vẽ sơ đồ lực lên piston riêng. Áp lực hai mặt ngược chiều, còn lực ngoài có dấu theo trục. Hợp lực bằng 0 chỉ trong trạng thái cân bằng cơ học.',
 pistonweight:'Piston có thể ở trên hoặc dưới khối khí. Hướng lực áp suất phụ thuộc mặt piston; trọng lực luôn hướng xuống. Không dùng một biểu thức dấu cố định cho mọi cách bố trí.',
 pvpath:'Theo dõi cùng một trạng thái trên ba mặt phẳng p–V, p–T và V–T. Chỉ diện tích có dấu trên p–V đại diện công thể tích trong quá trình gần cân bằng.',
 gasmeasure:'Mô hình tính số liệu từ định luật đã giả định. Hãy phân biệt kiểm tra đại số trong mô phỏng với đo thực tế có sai số và điều kiện nhiệt độ cần kiểm soát.',
 mercuryimmerse:'Dấu độ chênh mực phải lấy theo vị trí thực của hai mặt chất lỏng. Trong mô hình ống kín, áp suất và thể tích cột khí thay đổi đồng thời, không phải hai thông số độc lập.',
 fallingtube:'So sánh cân bằng thủy tĩnh trong hệ đứng yên với trường hợp cả hệ có gia tốc. Hình cột chất lỏng cần được diễn giải theo hệ quy chiếu đã chọn.',
 accelsystem:'Xét riêng lực tác dụng lên piston và phương trình chuyển động của nó; nếu dùng hệ quy chiếu gia tốc, phải đưa lực quán tính nhất quán.',
 thermalmotion30:'Các chấm đại diện cho phân bố chuyển động nhiệt chứ không phải tất cả phân tử có cùng tốc độ. Nhiệt độ liên hệ với động năng tịnh tiến trung bình.',
 earthfield:'Đầu Bắc của kim la bàn theo thành phần nằm ngang của từ trường tại nơi xét. Trường Trái Đất thật không phải lưỡng cực hoàn hảo, và cực từ không trùng cực địa lí.',
 barfield:'Đường sức ngoài nam châm có chiều từ N sang S; bên trong nối ngược lại thành đường kín. Kim thử chỉ hướng tiếp tuyến địa phương.',
 horseshoefield:'Ở vùng giữa hai cực đối diện, các đường sức thường gần song song; ở mép chúng loe ra, vì thế không mặc định toàn bộ không gian là trường đều.',
 ringfield:'Các phần của vòng góp từ trường cùng hướng tại tâm theo đối xứng. Không dùng quy luật suy giảm của dây thẳng dài để suy ra mọi điểm trên trục vòng.',
 solenoid:'Trường gần đều ở vùng giữa ống dài lí tưởng; vùng đầu ống có hiệu ứng mép. Các nét đường sức biểu thị hình học định tính, không phải phép đo B.',
 fluxarea:'Chọn pháp tuyến trước rồi đọc góc với B. Diện tích chiếu bằng 0 khi mặt song song đường sức; từ thông có dấu khi đảo pháp tuyến.',
 faraday:'Quan sát điện kế theo hướng biến thiên từ thông, không theo độ lớn tức thời của trường. Đứng yên ở một vị trí với từ thông không đổi không duy trì dòng cảm ứng.',
 gen1:'Đọc hai tín hiệu từ thông và suất điện động: cực trị của tín hiệu này tương ứng độ dốc bằng 0, không phải cực trị của tín hiệu kia.',
 coilgen:'Phân biệt góc của mặt khung và góc pháp tuyến. Sự quay làm hình chiếu diện tích thay đổi theo chu kì, tạo dạng sóng suất điện động trong mô hình lí tưởng.',
 gen3:'Ba đường có cùng chu kì nhưng lệch pha một phần ba chu kì. Điện áp tức thời của từng pha không phải giá trị hiệu dụng.',
 transformer2:'Hai cuộn có chung từ thông biến thiên nhưng điện áp có thể khác nhau. Mô hình lí tưởng bỏ các tổn thất, không có ý nghĩa hướng dẫn đấu điện thật.',
 transmission:'Sơ đồ minh họa bảo toàn năng lượng và tổn hao trên đường truyền. Các giá trị mô phỏng không phải chỉ dẫn vận hành hệ thống điện.',
 eddyplate:'Vòng dòng xoáy chỉ là cách biểu diễn các đường dòng bên trong vật dẫn liên tục. Tác dụng của dòng xoáy phụ thuộc biến thiên từ thông và không phải dòng trên dây riêng.',
 brake:'Năng lượng chuyển động chuyển thành nhiệt do dòng cảm ứng. Khi đứng yên trong trường tĩnh, hãm cảm ứng thụ động không tạo lực giữ tĩnh.',
 detect:'Sơ đồ minh họa việc ghép trường và phản ứng của vật dẫn khi trường biến đổi. Không suy ra khả năng nhận dạng vật cụ thể chỉ từ một nét tín hiệu định tính.',
 cooktop:'Năng lượng đến từ nguồn điện, trường biến thiên chuyển năng lượng tới vật dẫn. Không nói trường tĩnh tự cung cấp nhiệt.',
 furnace:'Sơ đồ chỉ minh họa biến đổi năng lượng điện thành nhiệt, không thể dùng để xác định điều kiện thực nghiệm hoặc vận hành thiết bị.',
 em3d:'Hình chiếu hai chiều biểu diễn ba phương vuông góc trong không gian; độ dài mũi tên được chuẩn hóa. Hai trường cùng pha, không lệch pha một phần tư chu kì.',
 speaker:'Màng loa có quán tính và lực phục hồi. Vì vậy lực tức thời đổi dấu không có nghĩa vận tốc màng đổi dấu ngay, và lực bằng 0 không có nghĩa màng đứng yên.',
 ammeter:'Kim ở vị trí cân bằng khi mômen tổng bằng 0. Cần phân biệt độ lệch cân bằng do dòng với quá độ dao động của kim khi thay đổi dòng.',
 motor2:'Các lực trên những cạnh đối diện có thể triệt tiêu về lực tổng nhưng vẫn tạo mômen quay. Mô hình giải thích chuyển hóa năng lượng, không tự tạo công.',
 forcebeam30:'Cân đòn liên hệ mômen của các lực quanh trục. Phải xác định đúng vật chịu lực, điểm tựa, cánh tay đòn và chiều moment trước khi viết cân bằng.',
 forcescale30:'Số chỉ cân phản ánh lực tác dụng lên vật được đặt trên cân. Lực tương tác giữa dây và nam châm tác dụng lên hai vật khác nhau; hãy phân biệt hai vật trước khi đọc dấu.',
 amperebalance27:'Sơ đồ cân bằng lực và phản lực minh họa định luật Newton. Cần nhận diện hệ vật và những ngoại lực thực sự tác dụng lên hệ.',
 railamp31:'Chỉ đọc mô hình ở mức nhận biết hướng lực, vectơ vận tốc và hợp lực. Hoạt ảnh lặp lại là cách minh họa, không phải quỹ đạo tuần hoàn của vật. Không dùng mô hình để xây dựng hay vận hành thiết bị.',
 massspec:'Xét sự khác nhau giữa vai trò của điện trường và từ trường trong hình minh họa. Các đường cong biểu diễn khái niệm nhận dạng hạt, không phải kích thước hoặc thiết lập thiết bị.',
 cyclotron:'Hình minh họa sự khác nhau giữa đổi hướng và đổi động năng. Không suy từ các cung vẽ chuẩn hóa ra thông số hay thiết kế thiết bị thực tế.',
 nuciso:'Đếm số nucleon trong sơ đồ và phân biệt số proton với số neutron. Không phải mọi tổ hợp đếm được đều là hạt nhân tồn tại hoặc bền.',
 nucruth:'Các quỹ đạo minh họa kết luận lịch sử về hạt nhân nhỏ và tích điện dương. Số đường vẽ không phải tần suất đo thật.',
 ruthring30:'Sơ đồ màn phát hiện minh họa rằng đa số đường đi gần thẳng, một số ít bị lệch mạnh; đây là lập luận định tính về cấu trúc nguyên tử.',
 nucbind:'Hai mức năng lượng trong hình cho thấy trạng thái liên kết có năng lượng thấp hơn các nucleon riêng rẽ. Không suy ra cấu tạo hoặc điều kiện phản ứng từ sơ đồ.',
 nucbindgraph:'Trục tung là năng lượng liên kết riêng, không phải tổng năng lượng liên kết. Đường cong xu hướng không đủ để kết luận độ bền phóng xạ của từng đồng vị.',
 nucreact:'Các chấm chỉ minh họa thay đổi thành phần, không phải số nucleon hay điều kiện phản ứng thực. Học khái niệm và bảo toàn ở mức chương trình.',
 chainConcept30:'Đây chỉ là sơ đồ sự kiện kế tiếp trong khái niệm phân hạch. Không suy ra tốc độ, quy mô, điều kiện hay phương pháp duy trì phản ứng từ hình.',
 nucchain31:'Hoạt ảnh là sơ đồ khái niệm, không đại diện cho số liệu vật lí hay điều kiện thực. Chỉ đọc ý nghĩa phân hạch ở mức phổ thông.',
 nucdecay:'Mỗi lần chạy mô hình xác suất có thể cho kết quả khác. Quy luật hàm mũ mô tả xu hướng thống kê của quần thể, không dự đoán từng hạt.',
 nucrad:'So sánh các loại biến đổi hạt nhân dựa trên sự thay đổi A,Z; không coi ký hiệu tia là chỉ dẫn xử lí nguồn bức xạ.',
 decaytypes30:'Đọc thành phần trước và sau để kiểm tra bảo toàn điện tích và số nucleon. Hình chỉ là biểu diễn ký hiệu, không mô tả cách tạo nguồn.',
 nucsafe:'Không dùng hình để ước lượng khoảng cách hoặc chọn che chắn ngoài thực tế. Việc đánh giá và kiểm soát nguồn thuộc cơ sở chuyên môn.',
 nucuse:'Phân biệt mục đích sử dụng, không mô phỏng quy trình kỹ thuật hay thao tác với nguồn thật.',
 nucplant30:'Chỉ xem chuỗi chuyển hóa năng lượng ở mức khái niệm: nhiệt thành cơ năng rồi điện năng. Các khối trong sơ đồ không mô tả cấu tạo, vận hành hay điều kiện của nhà máy.'};
function attachModel(id,isExtra){let host=$('labMount');if(!host)return;host.querySelector('.study-legacy')?.remove();const i=topicFor(id,isExtra),a=content[`${ch}:${i}`];if(!a)return;const sec=block(a,'Lý thuyết mở rộng của mô hình',true),specific=modelDetails[id];if(specific){let p=document.createElement('div');p.className='note';p.innerHTML=`<h3>Đọc hình và hiểu nguyên lí riêng</h3><p>${esc(specific)}</p>`;sec.querySelector('summary').after(p)}host.append(sec)}
const theoryBefore=theory;theory=function(){theoryBefore();attachTheory()};
const extraBefore=mountExtra;mountExtra=function(m){extraBefore(m);attachModel(m.id,true)};
const baseBefore=mountLab;mountLab=function(id,initial){baseBefore(id,initial);attachModel(id,false)};
if(mode==='theory')attachTheory();
})();
