/* =========================
   DARK / LIGHT THEME
========================= */

const themeToggle =
document.getElementById("themeToggle");

const body =
document.body;

const savedTheme =
localStorage.getItem("theme");

if(savedTheme === "light"){

    body.classList.add("light-mode");

    themeToggle.innerHTML =
    '<i class="fa-solid fa-sun"></i>';
}

themeToggle.addEventListener("click",()=>{

    body.classList.toggle("light-mode");

    if(body.classList.contains("light-mode")){

        localStorage.setItem(
            "theme",
            "light"
        );

        themeToggle.innerHTML =
        '<i class="fa-solid fa-sun"></i>';

    }else{

        localStorage.setItem(
            "theme",
            "dark"
        );

        themeToggle.innerHTML =
        '<i class="fa-solid fa-moon"></i>';
    }

});


/* =========================
   SCROLL REVEAL
========================= */

const revealElements =
document.querySelectorAll(
'.section, .project-card, .experience-card, .journey-card, .skill-card'
);

function revealOnScroll(){

    revealElements.forEach(element=>{

        const windowHeight =
        window.innerHeight;

        const revealTop =
        element.getBoundingClientRect().top;

        const revealPoint = 120;

        if(revealTop < windowHeight - revealPoint){

            element.classList.add("show");
        }
    });
}

window.addEventListener(
"scroll",
revealOnScroll
);

revealOnScroll();


/* =========================
   NAVBAR ACTIVE LINK
========================= */

const sections =
document.querySelectorAll("section");

const navLinks =
document.querySelectorAll(
".nav-links a"
);

window.addEventListener("scroll",()=>{

    let current = "";

    sections.forEach(section=>{

        const sectionTop =
        section.offsetTop - 150;

        const sectionHeight =
        section.clientHeight;

        if(pageYOffset >= sectionTop){

            current =
            section.getAttribute("id");
        }
    });

    navLinks.forEach(link=>{

        link.classList.remove("active");

        if(
            link.getAttribute("href")
            .includes(current)
        ){
            link.classList.add("active");
        }
    });
});


/* =========================
   COUNTER ANIMATION
========================= */

const counters =
document.querySelectorAll(".stats h2");

let counterStarted = false;

function runCounter(){

    if(counterStarted) return;

    const statsSection =
    document.querySelector(".stats");

    const sectionTop =
    statsSection.getBoundingClientRect().top;

    if(sectionTop < window.innerHeight){

        counterStarted = true;

        counters.forEach(counter=>{

            const original =
            counter.innerText;

            const numericValue =
            parseInt(original);

            let start = 0;

            const speed =
            numericValue / 80;

            const updateCounter = ()=>{

                start += speed;

                if(start < numericValue){

                    counter.innerText =
                    Math.floor(start);

                    requestAnimationFrame(
                    updateCounter
                    );

                }else{

                    counter.innerText =
                    original;
                }
            }

            updateCounter();
        });
    }
}

window.addEventListener(
"scroll",
runCounter
);

runCounter();


/* =========================
   SMOOTH SCROLL
========================= */

document
.querySelectorAll(
'nav a'
)
.forEach(anchor=>{

    anchor.addEventListener(
    "click",
    function(e){

        e.preventDefault();

        const target =
        document.querySelector(
        this.getAttribute("href")
        );

        target.scrollIntoView({

            behavior:"smooth"
        });

    });
});


/* =========================
   LOADING ANIMATION
========================= */

window.addEventListener(
"load",
()=>{

    document.body.classList.add(
    "loaded"
    );
});


/* =========================
   CURRENT YEAR FOOTER
========================= */

const yearElement =
document.getElementById(
"currentYear"
);

if(yearElement){

    yearElement.textContent =
    new Date().getFullYear();
}


/* =========================
   TYPEWRITER EFFECT
========================= */

const heroTitle =
document.querySelector(
".hero h2"
);

if(heroTitle){

    const text =
    heroTitle.innerText;

    heroTitle.innerText = "";

    let index = 0;

    function typeWriter(){

        if(index < text.length){

            heroTitle.innerHTML +=
            text.charAt(index);

            index++;

            setTimeout(
            typeWriter,
            60
            );
        }
    }

    typeWriter();
}