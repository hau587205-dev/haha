function openTab(tabId) {
    // Ẩn tất cả nội dung tab
    let tabs = document.getElementsByClassName("tab-content");
    for (let i = 0; i < tabs.length; i++) {
        tabs[i].style.display = "none";
    }

    // Hiển thị tab được chọn
    document.getElementById(tabId).style.display = "block";
}
