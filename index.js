// template_inqf8qa
// service_cp8o3pl
// rZfEOGP29MwGZc1ot

function contact(event) {
  event.preventDefault();
  const loading = document.querySelector('.modal__overlay--loading')
  const success = document.querySelector('.modal__overlay--success')
  loading.classList += " modal__overlay--visible";


  emailjs
   .sendForm(
    'service_cp8o3pl',
    'template_inqf8qa',
    event.target,
    'rZfEOGP29MwGZc1ot'
  ).then( () => {
    throw new Error("error");
     loading.classList.remove("modal__overlay--visible")
     success.classList += "modal__overlay--visible"
    console.log('this worked!')
  }).catch( () => {
    loading.classList.remove("modal__overlay--visible")
    alert(
      "The email service is temporarily unavailable. Please conact me directly  at brandnewdesygn@gmail.com"
    )
    
  })
}

