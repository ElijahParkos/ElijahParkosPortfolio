let active_nav = "";
const nav_btns = document.querySelectorAll("nav button");
nav_btns.forEach(btn=>btn.addEventListener('click',()=>{newTab(btn)}));
const nav_background = document.querySelector('.nav-background');
const tabs = document.querySelectorAll(".tab");
function newTab(clicked_button) {
    if(clicked_button.id === active_nav) return;
    
    active_nav = clicked_button.id;
    nav_btns.forEach(btn=>btn.classList.toggle("nav-active", btn === clicked_button));
    tabs.forEach(tab=>tab.classList.toggle("active-tab", tab.id===active_nav.slice(0,-4)));
    nav_background.style.width = `${clicked_button.offsetWidth}px`;
    nav_background.style.transform = `translateX(${clicked_button.offsetLeft}px)`;
}
newTab(nav_btns[0]);
window.addEventListener('resize', ()=>{
    const active_btn = nav_btns[Number(active_nav.at(-5))-1];
    nav_background.style.width = `${active_btn.offsetWidth}px`;
    nav_background.style.transform = `translateX(${active_btn.offsetLeft}px)`;
});

const cards = document.querySelectorAll(".card");
cards.forEach(card=>{
    card.addEventListener('click',()=>{expandCard(card)});
    card.addEventListener('keydown', (event)=>{
        if(event.key === 'space' || event.key === ' ') {
            event.preventDefault();
            card.click();
        }
    })
});


function expandCard(card) {
    const size = card.getBoundingClientRect();
    card.classList.toggle('is-open');
    const open_size = card.getBoundingClientRect();
    
    const animation = card.animate(
        [
            {width: `${size.width}px`, height: `${size.height}px`},
            {width: `${open_size.width}px`, height: `${open_size.height}px`}
        ],
        {
            duration: 200,
            easing: 'ease'
        }
    );

    card.style.boxSizing = 'border-box';
    animation.onFinish = () => {
        card.style.boxSizing = '';
    }
}