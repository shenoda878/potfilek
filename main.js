window.onload=()=>{

    document.getElementById("loader").style.display="none"
    
    }
    
    let icon_open_close_menu = document.querySelector(".open-close-menu")
    let nav = document.querySelector("nav")
    function toggelMenu(){
        if(icon_open_close_menu.classList.contains("active")){
            icon_open_close_menu.classList.remove("active")
            icon_open_close_menu.innerHTML= `<i class="fa-solid fa-bars"></i>`
            nav.classList.remove("active")
        } else{
            icon_open_close_menu.classList.add("active")
            icon_open_close_menu.innerHTML= `<i class="fa-regular fa-circle-xmark"></i>`
            nav.classList.add("active")
        }
    }
    
    
    // typing animation
    
    const words=[
    "Frontend Developer",
    "Web Designer",
    "JavaScript Developer"
    ]
    
    let i=0
    let j=0
    let current=""
    let deleting=false
    
    function type(){
    
    current=words[i]
    
    if(deleting){
    
    j--
    
    }else{
    
    j++
    
    }
    
    document.getElementById("typing").innerText=
    current.substring(0,j)
    
    if(!deleting && j==current.length){
    
    deleting=true
    
    setTimeout(type,1000)
    
    return
    
    }
    
    if(deleting && j==0){
    
    deleting=false
    i++
    
    if(i==words.length)
    i=0
    
    }
    
    setTimeout(type,100)
    
    }
    
    type()
    
    
    
    // theme
    
    const themeToggle=
    document.getElementById("themeToggle")
    
    themeToggle.onclick=()=>{
    
    document.body.classList.toggle("dark")
    
    }
    
    
    
    // whatsapp form
    
    document.getElementById("contactForm")
    .addEventListener("submit",function(e){
    
    e.preventDefault()
    
    const name=
    document.getElementById("name").value
    
    const email=
    document.getElementById("email").value
    
    const message=
    document.getElementById("message").value
    
    
    const phone="201234567890"
    
    
    const text=
    `Name: ${name}%0AEmail: ${email}%0AMessage: ${message}`
    
    
    window.open(
    `https://wa.me/${phone}?text=${text}`,
    "_blank"
    )
    })    