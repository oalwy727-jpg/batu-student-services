function filterServices() {
    let input = document.getElementById('searchInput').value.toLowerCase();
    let category = document.getElementById('categoryFilter').value;
    let cards = document.getElementsByClassName('service-item');

    for (let i = 0; i < cards.length; i++) {
        let title = cards[i].getElementsByTagName('h3')[0].innerText.toLowerCase();
        let itemCategory = cards[i].getAttribute('data-category');

        let matchesSearch = title.includes(input);
        let matchesCategory = (category === 'all' || itemCategory === category);

        if (matchesSearch && matchesCategory) {
            cards[i].style.display = 'block';
        } else {
            cards[i].style.display = 'none';
        }
    }
}function handleFormSubmit(event, messageId) {
    event.preventDefault(); // يمنع إعادة تحميل الصفحة
    document.getElementById(messageId).style.display = 'block'; // يظهر رسالة النجاح الخضراء
    event.target.reset(); // يمسح البيانات من الخانات بعد الإرسال
}
