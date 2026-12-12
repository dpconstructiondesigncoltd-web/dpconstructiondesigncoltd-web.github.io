# Kiểm tra và kế hoạch cập nhật website DP

Ngày kiểm tra: 12/12/2026, múi giờ Việt Nam.

Website: https://dpconstructiondesign.click/

## 1. Mục tiêu và phạm vi

Chuyển website sang giới thiệu sản phẩm ứng dụng trên store, giúp người dùng hiểu sản phẩm, mở đúng trang tải, tìm hỗ trợ và đọc chính sách riêng tư.

Đây là bản kiểm tra và kế hoạch, chưa triển khai thiết kế mới. Chưa có Figma/mẫu thiết kế đích hoặc danh sách ứng dụng thiết kế được chốt. Hướng giao diện dưới đây là đề xuất để duyệt, chưa phải kết quả đối chiếu với thiết kế đã có.

## 2. Kết quả kiểm tra hiện tại

| Bước | Phạm vi | Tình trạng và bằng chứng |
| --- | --- | --- |
| 1 | Trang chủ công khai, desktop | HTTP 200; ảnh nền tải được; DOM tại 1440px không tràn ngang. Nội dung vẫn là xây dựng, chỉ có link logo về trang chủ; người dùng chưa có đường tìm hoặc tải ứng dụng. |
| 2 | Bố cục mobile | Đã đọc CSS: dưới 640px ẩn tên thương hiệu ở thanh đầu trang, vẫn còn tên trong phần nội dung. Công cụ chụp ảnh không hoàn tất; chưa xác nhận bằng ảnh giao diện mobile. |
| 3 | Chính sách và hỗ trợ | Bản công khai chưa có link Privacy Policy. Bản index.html cục bộ đã có link từ lượt trước. Trang policy công khai trả HTTP 200. Chưa có email hỗ trợ trên trang chủ. |

### Vấn đề ưu tiên

- **P0 — Nội dung lệch sản phẩm:** “Design & Construction”, “Living spaces, thoughtfully made.”, “finished build” và ảnh biệt thự cùng gợi dịch vụ kiến trúc, xây dựng. Cần thay toàn bộ nhóm nội dung này, gồm cả meta description.
- **P0 — Thiếu hành động chính:** không có danh sách ứng dụng hoặc nút mở store.
- **P0 — Thiếu hỗ trợ và Privacy Policy trên bản công khai:** khách từ store chưa tìm được những liên kết này trên website.
- **P1 — Chưa phân biệt thương hiệu và pháp nhân:** cần một lời giới thiệu ngắn về hoạt động ứng dụng và tên công ty đầy đủ ở phần giới thiệu/chân trang.
- **P1 — Thiếu metadata chia sẻ:** HTML công khai chưa có canonical và Open Graph. Chưa thấy favicon, sitemap hoặc robots.txt trong các tệp được theo dõi của repository; cần bổ sung khi triển khai.
- **P2 — Khả năng tiếp cận:** cần kiểm lại độ tương phản chữ trên ảnh, nhận diện thương hiệu ở mobile, tiêu điểm bàn phím và vùng bấm khi thiết kế mới hoàn thành. Chưa kết luận đạt chuẩn tiếp cận từ lần kiểm tra này.

### Phần đang hoạt động

- Trang chủ, ảnh nền và đường dẫn /app-ads.txt truy cập được.
- Nguồn hiện tại là HTML/CSS tĩnh, phù hợp với website giới thiệu sản phẩm quy mô nhỏ; chưa cần đổi framework.
- Policy công khai hiện có: https://sites.google.com/view/dp-construction-ltd

Giới hạn: trình duyệt tích hợp không kết nối được; Chrome đọc được DOM trang chủ nhưng chụp ảnh bị lỗi quyền ghi và lần chụp tiếp theo không hoàn tất. Không có bộ ảnh được chấp nhận cho báo cáo. Nhận xét hiện tại dựa trên trang HTML công khai, DOM và mã nguồn; chưa phải đánh giá giao diện bằng ảnh đầy đủ. Chưa kiểm lại console, hiệu năng thực tế hoặc toàn bộ ứng dụng trên store trong lượt này.

## 3. Hướng thiết kế đề xuất

### Định vị và nội dung

- Giữ tên pháp lý **DAI PHONG CONSTRUCTION DESIGN COMPANY LIMITED** ở phần giới thiệu/chân trang; chốt tên thương hiệu hiển thị trước khi thay logo.
- Nếu danh mục gồm cả ứng dụng và game, dùng nhãn **Mobile Apps & Games**. Nếu chỉ giới thiệu công cụ thiết kế, đổi nhãn theo đúng danh sách sản phẩm đã xác nhận.
- Câu mở đầu đề xuất cho danh mục chung: **Thoughtfully crafted apps & games.** Nội dung về tính năng và lợi ích từng sản phẩm lấy từ bản store đã đối chiếu.
- Dùng tiếng Anh cho bản đầu để nhất quán với website và các trang store đã xem; chỉ thêm ngôn ngữ khác khi có nhu cầu cụ thể.
- Không thêm số lượt tải, điểm đánh giá, giải thưởng hoặc tuyên bố về dữ liệu nếu chưa có nguồn xác nhận.

### Bố cục và hình ảnh

- Hướng giao diện sáng, gọn, tập trung vào sản phẩm: nền kem #f5f0e7, chữ đậm #191a15; màu vàng #e1bb7e dùng làm điểm nhấn, kiểm lại độ tương phản trước khi dùng cho chữ/nút.
- Một phông sans-serif dễ đọc, phân cấp tiêu đề rõ; giảm chữ in hoa giãn rộng trong phần nội dung dài.
- Hero desktop gồm hai cột: lời giới thiệu và nút hành động bên trái, ảnh giao diện ứng dụng thật bên phải. Mobile xếp một cột, lời giới thiệu và nút chính xuất hiện sớm.
- Bỏ ảnh biệt thự khỏi nội dung giới thiệu ứng dụng. Ưu tiên icon, screenshot và hình quảng bá chính thức của từng app; chưa đủ asset thì chờ bổ sung, không dùng ảnh minh họa khiến khách hiểu sai tính năng.
- Các thẻ ứng dụng dùng cùng bố cục nhưng giữ icon và màu sản phẩm để dễ nhận diện.

## 4. Cấu trúc website đề xuất

| Khu vực | Nội dung | Hành động |
| --- | --- | --- |
| Header | Thương hiệu; Apps, About, Support | Điều hướng tới đúng khu vực; giữ tên dễ nhận diện trên mobile. |
| Hero | Giới thiệu hoạt động ứng dụng; ảnh sản phẩm nổi bật | Explore Our Apps → danh sách ứng dụng. |
| Our Apps | Icon, tên chính xác, mô tả ngắn, screenshot, nền tảng của từng app | Nút Google Play/App Store chỉ xuất hiện khi có link thật. |
| About | Giới thiệu ngắn và công ty vận hành | Giúp khách đối chiếu nhà phát triển trên store. |
| Support | Email công khai dpconstructiondesign.co.ltd@gmail.com; hướng dẫn ghi tên app và phiên bản khi liên hệ | Email Support qua mailto; chưa cần biểu mẫu hoặc backend. |
| Footer | Tên pháp nhân, Privacy Policy, Support | Mở policy công khai; không dùng URL /edit. |

Bản đầu dùng một trang chính với các mục neo để phù hợp phạm vi hiện tại. Chỉ thêm trang chi tiết riêng khi đã có đủ nội dung hoặc cần đường dẫn riêng cho từng sản phẩm.

## 5. Kế hoạch triển khai theo thứ tự

| Giai đoạn | Công việc | Kết quả để kiểm tra |
| --- | --- | --- |
| 1. Chốt đầu vào | Chốt danh sách app, tên thương hiệu, store URL, icon/screenshot, mẫu Figma nếu có; đối chiếu email và policy. | Bảng sản phẩm và bộ nội dung đã xác nhận; ghi rõ các mục còn thiếu. |
| 2. Chốt giao diện | Dựng hướng bố cục desktop/mobile, hệ chữ, màu và trạng thái nút; xác định vị trí nút tải và hỗ trợ. | Mockup hai kích thước để người dùng xem và chốt trước khi sửa giao diện toàn trang. |
| 3. Triển khai | Sửa index.html theo bố cục đã chọn; thêm asset tối ưu; nối các nút; đưa link Privacy Policy cục bộ vào bản phát hành; bổ sung metadata. | Bản xem trước chạy được, các nút có hành vi đúng. |
| 4. Kiểm tra và duyệt | Kiểm tra giao diện, liên kết, bàn phím, kích thước màn hình và phiên bản công khai/cục bộ; sửa lỗi trước bàn giao. | Bảng kiểm, ảnh desktop/mobile và bản sẵn sàng duyệt. |
| 5. Phát hành | Sau khi được yêu cầu xuất bản, push/deploy theo cấu hình GitHub Pages hiện có; đọc lại bản công khai. | Trang live đúng nội dung, link Privacy/Support/store hoạt động, app-ads.txt nguyên vẹn. |

Lịch đề xuất, chưa cam kết: bắt đầu **14/12/2026**, hoàn thành **16/12/2026** nếu đầu vào được chốt trước khi triển khai. Khoảng 25% tổng thời gian dành cho kiểm tra và người dùng review. Nếu thiếu asset hoặc mẫu thiết kế, điều chỉnh lịch cùng người dùng; không tự coi nội dung chưa xác nhận là đã duyệt.

## 6. Điều kiện hoàn thành

- Không còn ảnh biệt thự và câu chữ thi công trong phần giới thiệu ứng dụng hoặc metadata.
- Mọi app hiển thị có tên, icon, mô tả và URL store được đối chiếu; không có nút tải giả hoặc link giữ chỗ.
- Trong luồng chính, khách tìm thấy sản phẩm, tới store và tìm hỗ trợ/policy dễ dàng.
- Privacy Policy mở bằng URL công khai, không yêu cầu quyền sửa hoặc đăng nhập.
- Kiểm tra giao diện ít nhất tại 375, 768 và 1440px; kiểm thêm tràn ngang tại 320px và zoom 200%; không che nội dung hoặc nút chính.
- Nút/link có trạng thái focus nhìn thấy được; vùng bấm chính tối thiểu 44px; ảnh có mô tả phù hợp hoặc được đánh dấu trang trí.
- Không có lỗi tải asset/liên kết nội bộ hoặc lỗi JavaScript gây cản trở sử dụng; ảnh được nén và có kích thước xác định để hạn chế nhảy bố cục.
- Title, description, canonical và ảnh chia sẻ phản ánh đúng nội dung mới; không chặn lập chỉ mục ngoài ý muốn.
- /app-ads.txt giữ nguyên nội dung và vẫn trả HTTP 200. SHA-256 bản cục bộ lúc lập kế hoạch: 51189BFAA34A3EA7F789FC6E1E8E7B5EEB13158F08CC625CFBC330CEDCB86E84.
- Tách biệt website giới thiệu với khai báo store: thêm link policy không tự xác nhận Data safety hay nội dung chính sách của từng ứng dụng đã đúng.

## 7. Đầu vào còn cần

1. Link mẫu thiết kế/Figma, nếu có; nếu chưa có thì xem và chốt hướng mockup ở giai đoạn 2.
2. Danh sách ứng dụng thực sự đưa lên website, đặc biệt ứng dụng thiết kế được nhắc tới, cùng link store chính xác.
3. Logo thương hiệu mong muốn và quyền dùng icon/screenshot sản phẩm.

Trạng thái ở thời điểm lập kế hoạch: mã nguồn chưa đổi giao diện, link Privacy Policy còn ở bản cục bộ. Các cập nhật tiếp theo được ghi dưới đây để giữ nguyên bối cảnh kiểm tra ban đầu.

## 8. Cập nhật thực hiện ngày 12/12/2026

Sau khi người dùng yêu cầu thực hiện, đã triển khai hướng giao diện nền sáng và thay nội dung xây dựng bằng giới thiệu ứng dụng. Link Privacy Policy đã được phát hành riêng ở commit cab5e02 trước lượt đổi giao diện này.

- Hoàn thành header, hero với hình quảng bá chính thức, hai mục sản phẩm, About, Support/FAQ và footer.
- Hai sản phẩm được xác minh trên Google Play: Fidget Trade: Dumpling Fun và Game Emulator - Classic Play. Không coi đây là danh sách đầy đủ mọi ứng dụng của công ty; chưa thêm ứng dụng thiết kế hoặc bản iOS chưa có link xác nhận.
- Tải icon/hình quảng bá từ các URL chính thức được ghi trong scripts/fetch-store-assets.py; lưu ảnh WebP cục bộ. Các hình này là ảnh quảng bá trên store, không tuyên bố là ảnh QA gameplay độc lập.
- Bổ sung stylesheet riêng, favicon DP dạng chữ, canonical, Open Graph, robots.txt và sitemap.xml.
- Giữ HTML/CSS tĩnh và danh tính công ty; không thêm biểu mẫu gửi dữ liệu, analytics hoặc thư viện phía khách.
- Giữ nguyên app-ads.txt; SHA-256 đối chiếu với bản trước thay đổi không đổi.
- Đã kiểm tra trình duyệt tại 320, 375, 720, 768 và 1440px: không tràn ngang, ảnh tải được, đích neo hợp lệ, các nút chính và mục FAQ đạt vùng bấm cao tối thiểu 44px.
- Đã kiểm tra mở FAQ, điều hướng danh mục, đích Google Play, email, Privacy Policy, skip link và Tab. Không ghi nhận lỗi mạng/JavaScript trong lần kiểm tra tự động.
- Chụp và xem được ảnh toàn trang desktop/mobile bằng phiên Chrome headless riêng. Ảnh và JSON kết quả được giữ cục bộ; scripts/verify-site.mjs tái tạo được kết quả.
- Giới hạn: 720px là kiểm tra reflow tương đương độ rộng CSS khi desktop 1440px zoom 200%, không thay cho kiểm tra zoom trực tiếp, thiết bị thật hoặc trình đọc màn hình. Nội dung policy và Data safety của ứng dụng không được sửa trong lượt này.

### Quyết định đã tự chốt

1. Quyết: triển khai hướng nền sáng trong kế hoạch hiện có — vì người dùng đã yêu cầu thực hiện và chưa cung cấp mẫu thiết kế khác — nếu sai tốn chỉnh lại CSS/bố cục.
2. Quyết: giới thiệu hai sản phẩm Android có store và artwork đã xác minh — vì chưa có link ứng dụng thiết kế hoặc App Store cụ thể — nếu sai tốn thay danh mục, nội dung và ảnh sản phẩm.
3. Quyết: giữ thương hiệu DP, tên công ty và HTML/CSS tĩnh — vì nhận diện và hệ thống xuất bản hiện tại vẫn dùng được — nếu sai tốn đổi nhận diện hoặc bổ sung kiến trúc khi phạm vi mở rộng.

Phát hành giao diện mới sẽ được xác nhận sau khi commit, push bằng tài khoản nnquyen999 và kiểm tra bản công khai.

## 9. Điều chỉnh phạm vi: landing page tối giản

Người dùng yêu cầu bỏ thông tin các ứng dụng và chỉ giữ landing page. Yêu cầu này thay thế phần danh mục sản phẩm trong kế hoạch ban đầu.

- Bỏ tên, mô tả, ảnh, icon và link store của từng sản phẩm, gồm cả ảnh chia sẻ Open Graph.
- Thu gọn thành header, lời giới thiệu chung, nút liên hệ, email và Privacy Policy; bỏ danh mục, About riêng và FAQ ứng dụng.
- Giữ phong cách nền sáng, thương hiệu DP và tên pháp nhân.
- Dọn CSS, artwork sản phẩm và script tải artwork không còn sử dụng; cập nhật hướng dẫn và kiểm tra trình duyệt theo phạm vi landing page.
- Giữ nguyên app-ads.txt và chính sách riêng tư được liên kết.

Quyết: giữ nội dung giới thiệu chung về thiết kế và trải nghiệm số — vì người dùng yêu cầu landing page không có thông tin từng app — nếu sai tốn sửa nội dung hero.

## 10. Phong cách studio thiết kế — 13/12/2026

Người dùng yêu cầu website trông giống web design hơn. Giữ phạm vi landing page, không đưa lại thông tin ứng dụng.

- Dùng nền kem, chữ đen và điểm nhấn xanh cobalt; kết hợp sans-serif với serif nghiêng bằng font hệ thống.
- Hero hai cột gồm lời giới thiệu và khối typography “Design notes”, kèm mục ngắn về cách tiếp cận thiết kế. Không thêm portfolio, khách hàng, chứng nhận hay số liệu mẫu.
- Giữ liên hệ thật, tên pháp nhân và Privacy Policy. Nút mũi tên trong Design notes dẫn tới mục cách tiếp cận, không là điều khiển giả.
- Bố cục mobile xếp một cột; kiểm tra reflow, liên kết, focus, vùng bấm và lỗi tải bằng bộ kiểm tra hiện có. Các phần tử điều hướng được ẩn theo breakpoint không bị tính nhầm là vùng bấm nhỏ.

Quyết: dùng hướng typography studio thiết kế — vì đây là thay đổi phong cách trên landing page hiện có và không cần nội dung sản phẩm — nếu sai tốn sửa CSS và nội dung hero.
