// Sửa chữ và các bước câu chuyện ở đây.
// id: [hình, tên, giải thích]
const SCENE_O={
grill:["🔥","/grill-me","Người bạn khó tính ngồi hỏi vặn tới khi ý tưởng rõ ràng."],
plan:["📝","Plan","Tờ kế hoạch chờ bạn đóng dấu duyệt."],
anti:["🖥️","Antigravity","Màn hình camera: nơi giao việc và xem robot làm."],
local:["🏡","Localhost","Bếp nhỏ ở nhà: chỉ máy bạn xem được."],
branch:["🌿","Branch","Bàn nấu thử, không đụng tới món đang bán."],
merge:["🤝","Merge","Chép món từ bàn thử vào sổ chính."],
repo:["🗄️","Repo (két sắt lớn)","Chứa cả dự án và lịch sử mọi lần thay đổi."],
folder:["🗂️","Thư mục","Các ngăn trong két: src, public, docs."],
prd:["📐","PRD","Bản thiết kế cả quán."],
readme:["👋","README","Tờ bàn giao cho người mới."],
claude:["📜","CLAUDE.md","CLAUDE.md / AGENTS.md: nội quy bếp, AI đọc mỗi ca."],
md:["📄","File .md","Loại giấy chữ thường mà người và AI đều đọc được."],
list:["🛒","Dependency","Danh sách đi chợ: những thứ bắt buộc phải có."],
ignore:["🚫",".gitignore","Tờ ghi những thứ không mang ra ngoài."],
env:["🔐",".env","Hộp khoá giữ bí mật, không gửi lên phố."],
git:["☁️","GitHub","Kho công thức trên phố. Push gửi đi, pull mang về, clone chở cả bộ lần đầu."],
lib:["🚚","Library","Nhà cung cấp giao nước mắm, rau tới bếp."],
deploy:["🎉","Deploy","Treo biển Mở cửa: đưa web lên Internet."],
native:["🏪","Native","Chi nhánh xây riêng: app cài trên máy."],
be:["🔥","Backend","Cả căn bếp: xử lý yêu cầu, khách không nhìn thấy."],
skill:["📖","Skill","Kệ sách công thức cho từng việc."],
term:["📢","Terminal","Loa gọi bếp: ra lệnh bằng chữ."],
mcp:["📻","MCP","Bộ đàm chuẩn để AI gọi công cụ bên ngoài."],
db:["📦","Database","Phòng kho: nơi cất dữ liệu."],
crud:["📋","CRUD","Bốn việc trên kệ kho: nhập, xem, đổi, bỏ."],
api:["🛎️","API (cửa gọi món)","Cầu nối sảnh và bếp. API Key là thẻ nhân viên, giữ kín."],
fe:["🪑","Frontend","Thực đơn, bàn ghế, nút bấm: thứ khách thấy và chạm."],
comp:["🧩","Component","Khuôn làm thẻ món: làm một lần, dùng nhiều nơi."],
resp:["📱","Responsive","Bàn gấp: web tự co giãn theo màn hình."],
bug:["🐛","Bug","Con bọ trong đĩa: phần mềm chạy sai."]
};
// id: [hình, tên, chỗ đứng ban đầu, giải thích]
const SCENE_A={
guest:["🧑","Khách","fe","Người dùng."],
waiter:["🤵","Phục vụ","api","API: mang yêu cầu vào và mang kết quả ra."],
robot:["🤖","Đầu bếp robot","be","Agent: AI xây và sửa bếp. Khi khách gọi món, bếp Backend tự chạy."],
owner:["🧑‍💼","Chủ quán","plan","Bạn: người quyết định và duyệt."]
};
// Mỗi bước: [đồ vật, chuyện xảy ra, {nhân vật: đi tới}]
const SCENE_S=[
["Khách gọi món",[
["fe","Khách mở thực đơn và chọn phở.",{guest:"fe",waiter:"fe"}],
["api","Phục vụ mang phiếu vào cửa gọi món.",{waiter:"api"}],
["be","Bếp tự xử lý phiếu.",{}],
["db","Bếp lấy nguyên liệu trong kho.",{}],
["api","Món được đưa trả ra.",{waiter:"api"}],
["crud","Khách gọi thêm (tạo), xem đơn (xem), đổi món (sửa), huỷ món (xoá).",{waiter:"fe"}]]],
["Có sự cố",[
["bug","Khách gọi phở mà bếp ra bún chả.",{waiter:"bug",guest:"bug"}],
["prd","Chủ quán ghi rõ: ở đâu, làm gì, mong gì, thực tế ra gì.",{owner:"bug"}],
["be","Robot tìm chỗ sai trong bếp và sửa.",{robot:"be"}],
["fe","Khách nhận đúng phở.",{waiter:"fe",guest:"fe"}]]],
["Thêm món mới",[
["grill","Chủ quán muốn thêm món. AI hỏi vặn: bán cho ai, giá bao nhiêu?",{owner:"grill",robot:"prd"}],
["prd","Câu trả lời được ghi thành bản thiết kế.",{owner:"prd"}],
["plan","Robot trình kế hoạch, chủ quán duyệt.",{robot:"plan"}],
["anti","Robot vào căn bếp của mình.",{robot:"anti"}],
["claude","Robot đọc nội quy.",{robot:"claude"}],
["skill","Robot lấy đúng công thức.",{robot:"skill"}],
["term","Robot gõ lệnh cho máy.",{robot:"term"}],
["list","Robot xem danh sách những thứ cần có.",{robot:"list"}],
["lib","Xe giao nguyên liệu mua sẵn tới.",{robot:"lib"}],
["mcp","Robot gọi bộ đàm hỏi nhà cung cấp.",{robot:"mcp"}],
["branch","Món mới được nấu ở góc riêng.",{robot:"branch"}],
["comp","Robot dùng khuôn để tạo ô món mới trên thực đơn.",{robot:"comp"}],
["local","Chủ quán nếm thử.",{owner:"local"}],
["merge","Ngon rồi, món vào thực đơn chính.",{owner:"merge"}]]],
["Lưu sổ, khai trương",[
["repo","Chủ quán cất cả công thức vào tủ.",{owner:"repo"}],
["folder","Mỗi thứ một ngăn.",{owner:"folder"}],
["md","Ghi chép được viết bằng file .md.",{owner:"md"}],
["readme","Tờ đầu tiên chỉ cho người mới cách mở quán.",{owner:"readme"}],
["env","Chìa khoá bí mật vào két, không gửi đi đâu.",{owner:"env"}],
["git","Bản sao công thức được gửi lên kho trên mạng.",{owner:"git"}],
["deploy","Bật biển Mở cửa!",{owner:"deploy"}],
["resp","Khách dùng điện thoại vẫn ngồi vừa bàn.",{guest:"resp"}]]]
];
