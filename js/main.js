// فتح وإغلاق قائمة الموبايل + تغيير لون زر الهامبرغر
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  navToggle.classList.toggle('active');
  navLinks.classList.toggle('active');
});

// لما نضغط على أي رابط جوا القائمة (بالموبايل) نسكرها تلقائيًا
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navToggle.classList.remove('active');
    navLinks.classList.remove('active');
  });
});

// لما تكون موجودة، بنعطل الإرسال الفعلي (ما في سيرفر) ونعرض رسالة تأكيد
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('تم استلام طلب الحجز بنجاح! سيتواصل معك فريقنا قريبًا لتأكيد الموعد.');
    contactForm.reset();
  });
}

