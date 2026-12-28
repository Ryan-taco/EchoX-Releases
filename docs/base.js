const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s))

function paint(root=document){root.querySelectorAll('[i]').forEach(n=>{n.innerHTML=icons[n.getAttribute('i')]||''})}


paint()
