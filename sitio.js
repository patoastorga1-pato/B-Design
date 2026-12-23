const $ = selector => document.querySelector(selector)
const proyectos = [
 ['isla.webp','Isla iluminada','Cocinas'],
 ['carbon.webp','Grafito y madera','Cocinas'],
 ['gris.webp','Cocina en L','Cocinas'],
 ['madera.webp','Isla con tarja','Cocinas'],
 ['barra.webp','Barra en península','Cocinas'],
 ['blanco.webp','Blanco y negro','Cocinas'],
 ['018.jpg','Vestidor iluminado','Clósets'],
 ['019.jpg','Clóset abierto','Clósets'],
 ['023.jpg','Mueble de baño','Muebles'],
 ['024.jpg','Gabinete a medida','Muebles'],
 ['020.jpg','Centro de TV · Render','Muebles']
]
let actual=0
function cambiar(paso){
 actual=(actual+paso+3)%3
 const [foto,titulo]=proyectos[actual]
 $('#portada').src='img/'+foto
 $('#portada').alt=titulo
 $('#caption').textContent=titulo
 $('#num').textContent='0'+(actual+1)
 $('.slides i').style.setProperty('--pos',(actual+1)*100/3+'%')
}
$('#prev').onclick=()=>cambiar(-1)
$('#next').onclick=()=>cambiar(1)
function abrir(estado){
 $('#menu').setAttribute('aria-expanded',estado)
 $('#nav').classList.toggle('open',estado)
}
$('#menu').onclick=()=>abrir(!$('#nav').classList.contains('open'))
$('#nav').onclick=()=>abrir(false)
document.addEventListener('keydown',e=>{if(e.key==='Escape') abrir(false)})
const visor=$('dialog'), formulario=$('#form')
$('#close').onclick=()=>visor.close()
visor.onclick=e=>{if(e.target===visor)visor.close()}
function mostrar(filtro){
 $('#galeria').replaceChildren()
 for(const [foto,titulo,grupo] of proyectos){
  if(filtro!=='Todos'&&grupo!==filtro)continue
  const boton=document.createElement('button'), imagen=new Image()
  imagen.loading='lazy'
  imagen.src='img/'+foto
  imagen.alt=''
  boton.append(imagen,titulo)
  boton.onclick=()=>{
   $('dialog img').src=imagen.src
   $('dialog img').alt=titulo
   $('dialog span').textContent=titulo
   $('dialog a').onclick=()=>{
    formulario.elements.tipo.selectedIndex=grupo==='Cocinas'?0:grupo==='Clósets'?1:foto==='020.jpg'?2:3
    const campo=formulario.elements.ideas
    campo.value='Referencia: '+titulo+'\n'+campo.value.replace(/^Referencia: .*\n?/,'')
    visor.close()
   }
   visor.showModal()
   window.dataLayer?.push({event:'ver_proyecto', proyecto:titulo, categoria:grupo})
  }
  $('#galeria').append(boton)
 }
}
mostrar('Todos')
const filtros=document.querySelectorAll('.tabs button')
filtros.forEach(b=>b.onclick=()=>{
 filtros.forEach(t=>t.setAttribute('aria-pressed',t===b))
 mostrar(b.textContent)
})
formulario.onsubmit=e=>{
 e.preventDefault()
 const datos=Object.fromEntries(new FormData(formulario))
 const texto=['Hola, soy '+datos.nombre+'. Me interesa cotizar un proyecto con B Design.',
 'Proyecto: '+datos.tipo,'Ubicación: '+datos.zona,datos.monto&&'Presupuesto (MXN): '+datos.monto,datos.ideas].filter(Boolean).join('\n')
 window.dataLayer?.push({event:'cotizacion_whatsapp', tipo_proyecto:datos.tipo})
 window.open('https://wa.me/523338006955?text='+encodeURIComponent(texto),'_blank','noopener')
}

