/*
 * Main JavaScript for the Portfolio Website
 * Handles smooth scrolling for internal navigation links and basic
 * client-side form submission feedback for the contact form. Feel free
 * to extend this file with additional interactivity as your website
 * grows.
 */

document.addEventListener('DOMContentLoaded', () => {
    // Smooth scrolling for internal anchors in the navigation menu
    const navLinks = document.querySelectorAll('nav a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', (event) => {
            event.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });


    const steps=['One place available','Alex confirmed · no seats left','Sam joins the waitlist','Alex cancelled · Sam automatically confirmed','Sam checked in · 1 actual visit'];
    const actions=['Register Alex','Join as Sam','Cancel Alex’s place','Check in Sam','Start again'];
    let step=0;
    const button=document.querySelector('#pilot-step');
    if(button)button.onclick=()=>{
      step=(step+1)%steps.length;
      document.querySelector('#pilot-status').textContent=steps[step];
      button.textContent=actions[step];
    };
    const contact=document.querySelector('#pilot-contact');
    if(contact)contact.onclick=()=>{
      const message=document.querySelector('#message');
      if(!message.value)message.value='I would like to arrange a Mitfunke demo for our campus. Our preferred dates are ';
    };
    const form=document.querySelector('#contact-form');
    if(!form)return;
    const inbox=form.dataset.inbox==='/demo-request';
    const status=document.querySelector('#contact-status');
    if(inbox){form.querySelector('button').textContent='Send enquiry'; status.textContent='Your message will be sent to the project inbox.';}
    form.addEventListener('submit',async event=>{
      event.preventDefault();
      const data=Object.fromEntries(new FormData(form));
      if(inbox){
        try {
          const result=await fetch('/demo-request',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({campus:data.name,email:data.email,interest:data.message,source:'portfolio'})});
          if(!result.ok||!(await result.json()).received)throw Error();
          status.textContent='Enquiry received.';form.reset();
        }catch{status.textContent='Delivery not confirmed. Please retry.'}
      }else{
        const a=document.createElement('a');
        a.href=URL.createObjectURL(new Blob([data.name,'\n',data.email,'\n',data.message],{type:'text/plain'}));
        a.download='enquiry.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);
        status.textContent='Draft downloaded. Nothing has been sent.';
      }
    });
});
