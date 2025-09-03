
let imgBox = document.querySelector(".imgBox") 
        let index = 1; 
        let total  = document.querySelectorAll(".imgBox .img").length;
        let step = 100 / total
        let ss ;
        function moveImg(){
            imgBox.style.transform = `translateX( ${-step*index}%)`
            
        }
        function nextImg(){
            index++ 
            moveImg();
        }

        function prevImg(){
            index--
            moveImg() 
        }

            moveImg()
        function fixloop(){
            if( index === total -1 ){ 
                imgBox.style.transition = "none" 
                index = 1 
                moveImg(); 
                imgBox.offsetWidth;
                imgBox.style.transition = "0.5s"
            }else if( index === 0 ){ 
                imgBox.style.transition = "none"
                index = total-2 
                moveImg(); 
                imgBox.offsetWidth;
                imgBox.style.transition = "0.5s" 
            }
        }
        
    slideInterval = setInterval(nextImg,3000);
    function stopSlide(){
        clearInterval(slideInterval);
    }
    // 스크롤 시작
document.addEventListener("DOMContentLoaded", () => {
  const sec1 = document.querySelector(".sec1");

  // 페이지 열리자마자 0.2초 뒤에 클래스 추가 → 자연스러움
  setTimeout(() => {
    sec1.classList.add("on");
  }, 100);
});

// 두번째 섹션
document.addEventListener("DOMContentLoaded", () => {
  const textBox2 = document.querySelector(".textBox2");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        textBox2.classList.add("show"); // 화면 들어오자마자 실행
        observer.unobserve(textBox2);   // 한 번만 실행
      }
    });
  }, { threshold: 0 }); // 0 = 요소가 보이자마자 실행

  observer.observe(textBox2);
});

document.addEventListener("DOMContentLoaded", () => {
  const reveals = document.querySelectorAll(".reveal");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        observer.unobserve(entry.target); // 한 번만 실행
      }
    });
  }, { threshold: 0.2 }); // 요소가 20% 보이면 실행

  reveals.forEach(el => observer.observe(el));
});