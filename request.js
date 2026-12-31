const form=document.querySelector('#request')
form.addEventListener('submit',async event=>{
 event.preventDefault()
 const button=form.querySelector('button'), status=form.querySelector('[role=status]')
 if(button.disabled)return
 const config=window.awqalConfig
 button.disabled=true
 status.textContent='Sending…'
 try{
  const result=await fetch(config.url+'/rest/v1/awqal_requests',{
   method:'POST',headers:{apikey:config.publishableKey,'Content-Type':'application/json',Prefer:'return=minimal'},
   body:JSON.stringify(Object.fromEntries(new FormData(form))),signal:AbortSignal.timeout(15000)
  })
  if(!result.ok)throw Error()
  form.reset()
  status.textContent='Request received. Awqal will review it. Account deletion requires a separate identity check.'
 }catch{
  status.textContent='We couldn’t confirm receipt. Check your connection and try again.'
 }finally{button.disabled=false}
})
