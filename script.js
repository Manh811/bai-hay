/**
 * Bước 8 & 9: Hàm được tự động gọi khi trang web tải xong (onload)
 * Chức năng: Duyệt qua tất cả ảnh gallery bằng vòng lặp FOR và tự động thêm thuộc tính tabindex="0"
 */
function initializeGallery() {
    // 9a. Thông báo console.log xác nhận sự kiện onload kích hoạt
    console.log("=== Trang web đã tải xong (sự kiện onload đã kích hoạt)! ===");
  
    // Lấy tất cả các thẻ <img> có class 'preview'
    let images = document.querySelectorAll(".preview");
  
    // 9b. Viết vòng lặp FOR để lặp qua từng hình ảnh
    for (let i = 0; i < images.length; i++) {
      // 9c. Thêm thuộc tính tabindex để hỗ trợ điều hướng bằng phím Tab
      images[i].setAttribute("tabindex", "0");
      console.log("Đã gán tabindex='0' cho ảnh thứ " + (i + 1) + ": " + images[i].alt);
    }
  }
  
  /**
   * Bước 6 & 7: Hàm cập nhật hình ảnh và văn bản (dành cho onmouseover & onfocus)
   */
  function upDate(previewPic) {
    console.log("Sự kiện Focus / Mouseover kích hoạt trên ảnh:", previewPic.alt);
  
    let imageDiv = document.getElementById("image");
  
    // Cập nhật nội dung văn bản (alt)
    imageDiv.innerText = previewPic.alt;
  
    // Cập nhật hình nền (src)
    imageDiv.style.backgroundImage = "url('" + previewPic.src + "')";
  }
  
  /**
   * Bước 6 & 7: Hàm khôi phục lại trạng thái ban đầu (dành cho onmouseleave & onblur)
   */
  function unDo() {
    console.log("Sự kiện Blur / Mouseleave kích hoạt - Khôi phục trạng thái.");
  
    let imageDiv = document.getElementById("image");
  
    // Đưa hình nền về mặc định
    imageDiv.style.backgroundImage = "url('')";
  
    // Đưa văn bản về mặc định
    imageDiv.innerText = "Di chuột qua một hình ảnh bên dưới để hiển thị ở đây.";
  }