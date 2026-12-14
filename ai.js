const status=document.getElementById('copy-status');
for(const button of document.querySelectorAll('.copy-prompt')){
  button.hidden=false;
  button.addEventListener('click',async()=>{
    const input=document.getElementById(button.dataset.prompt);
    try{await navigator.clipboard.writeText(input.value);status.textContent='Prompt copied. Paste it into your chosen assistant.';}
    catch{input.focus();input.select();status.textContent='Clipboard unavailable. Prompt selected; use your device copy command.';}
  });
}
