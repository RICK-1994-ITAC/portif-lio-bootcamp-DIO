let sections = document.querySelectorAll('section')
let links = document.querySelectorAll('header nav a')


window.onscroll =()=>{

    sections.forEach(item =>{
        let positionScroll = Math.round(window.scrollY)+110
        let offset = item.offsetTop
        let offsetheight = item.offsetHeight
        let id= item.id

        if(positionScroll >= offset && positionScroll < offset + offsetheight){
            
            
            
            links.forEach(link=>{
                link.classList.remove('active')
                
                document.querySelector(`header nav a[href="#${id}"]`).classList.add('active')
                
            })
            
        }
        
    })
    
}

/*menu-icon*/

let menu = document.querySelector('header #menu-icon')
let nav = document.querySelector('header nav')

menu.addEventListener('click',()=>{
    menu.classList.toggle('bx-x')
    nav.classList.toggle('open-Close');

    nav.addEventListener('click', ()=>{
        nav.classList.remove('open-Close')
        menu.classList.remove('bx-x')
    })
})

/*---scroll reveal--- */

ScrollReveal({ 
    reset: true,
    distance: '10%',
    duration: 2000,
    delay: 200,
    mobile: true
});

ScrollReveal().reveal('.home-apresentacao , .sobre-conteudo h1, .projetos h1 , .contato h1', { origin: 'top'})

ScrollReveal().reveal('.home-image, .sobre-image , .sobre-conteudo .msg, .projeto-container , .contato form', { origin: 'bottom'})

ScrollReveal().reveal('.home-apresentacao h1 , .sobre-conteudo h2', { origin: 'left'})

ScrollReveal().reveal('.home-apresentacao-descricao h5, .sobre-conteudo p ', { origin: 'right'})


/*Typed.js animation */

const animationTyped = new Typed('.h2-span-typed',{
    strings : ['Sou Desenvolvedor Frontend', 'Ultilizo as seguintes tecnologias:', 'HTML, CSS e Javascript.', 'Atualmente estudando outras Tecnologias.'],
    typeSpeed: 100,
    backSpeed: 50,
    backDelay: 1000,
    loop: true
})