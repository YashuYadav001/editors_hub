const cards = document.querySelectorAll(".asset-card");
const search = document.getElementById("searchAsset");
const btns = document.querySelectorAll(".cat-btn");

let active = "all";

/* 3D tilt */
cards.forEach(card=>{

    card.addEventListener("mousemove", e=>{
        const r = card.getBoundingClientRect();
        const x = e.clientX - r.left;
        const y = e.clientY - r.top;

        const rx = -(y-r.height/2)/20;
        const ry = (x-r.width/2)/20;

        card.style.transform =
            `rotateX(${rx}deg) rotateY(${ry}deg) scale(1.02)`;
    });

    card.addEventListener("mouseleave", ()=>{
        card.style.transform="rotateX(0) rotateY(0)";
    });
});

/* filter */
function filter(){

    const text = search.value.toLowerCase();

    cards.forEach(card=>{
        const title = card.dataset.title.toLowerCase();

        const matchText = title.includes(text);
        const matchCat = active==="all" || card.classList.contains(active);

        card.style.display = (matchText && matchCat) ? "flex" : "none";
    });
}

search.addEventListener("input", filter);

btns.forEach(btn=>{
    btn.onclick=()=>{
        btns.forEach(b=>b.classList.remove("active"));
        btn.classList.add("active");
        active=btn.dataset.filter;
        filter();
    };
});
