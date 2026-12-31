/* ==========================================================================
   CONTEÚDO: para acrescentar uma peça, salve em assets/pecas/ dois arquivos,
   nome.webp (grande) e nome-p.webp (720px de largura), e some uma linha aqui.
   Os filtros, os números e o mural se ajustam sozinhos.
   ========================================================================== */
const AREAS = { social: 'Social media', campanha: 'Campanha', branding: 'Branding', fotografia: 'Fotografia' }
const PECAS = [
  { id: 'vogue', area: 'branding', titulo: "Vogue Concept", w: 1080, h: 1369,
    texto: "Projeto editorial focado em branding fashion, identidade visual moderna e direção criativa inspirada em revistas de moda." },
  { id: 'cafe', area: 'social', titulo: "Coffee Shop Design", w: 1080, h: 1350,
    texto: "Peça publicitária para o nicho de gastronomia e cafeterias, com apelo sensorial através de cores quentes e efeitos de profundidade para uma composição convidativa." },
  { id: 'sextou', area: 'social', titulo: "Burger Primer Design", w: 1080, h: 1350,
    texto: "Criativo para food delivery e hamburgueria, com forte apelo visual, tipografia bold sobreposta e paleta de cores quentes para impulsionar vendas de fim de semana." },
  { id: 'autoridade', area: 'social', titulo: "Personal Branding", w: 1080, h: 1350,
    texto: "Design focado em posicionamento de marca pessoal e liderança, com minimalismo elegante e tipografia editorial sofisticada para construção de autoridade digital." },
  { id: 'partiu', area: 'campanha', titulo: "Partiu Maldivas", w: 1080, h: 1350,
    texto: "Manipulação digital e direção de arte para o mercado de turismo, com transição criativa de cenários simulando a imersão em um destino paradisíaco." },
  { id: 'portfolio', area: 'social', titulo: "Premium Portfolio Design", w: 1080, h: 1350,
    texto: "Design institucional para apresentação de portfólio de alto padrão, com paleta de tons neutros e dourados e tipografia serifada elegante." },
  { id: 'acai', area: 'fotografia', titulo: "Fotografia Publicitária", w: 1200, h: 1600,
    texto: "Projeto fotográfico desenvolvido para destacar produtos gastronômicos através de composição visual e iluminação." },
  { id: 'decada', area: 'campanha', titulo: "Estudo Estético: 1980", w: 1080, h: 1350,
    texto: "Projeto de resgate histórico focado na evolução da publicidade e nos padrões da beleza feminina na década de 1980. Combina direção de arte nostálgica, fotografia em tons clássicos e tipografia marcante." },
  { id: 'pizza', area: 'social', titulo: "Pizza Delivery Design", w: 1080, h: 1080,
    texto: "Design publicitário para food delivery, explorando urgência através da fusão visual entre o produto e um relógio, com forte contraste cromático e foco em conversão." },
  { id: 'nike', area: 'campanha', titulo: "Nike Running", w: 1080, h: 600,
    texto: "Campanha criativa inspirada em performance esportiva, branding visual e marketing para redes sociais." },
  { id: 'academia', area: 'social', titulo: "Academia Smart", w: 1080, h: 1080,
    texto: "Post comercial para o segmento de fitness e bem-estar, unindo identidade visual forte, cores vibrantes e gatilhos de conversão direcionados para captação de clientes." },
  { id: 'advogado', area: 'social', titulo: "Marketing Jurídico", w: 1080, h: 1350,
    texto: "Criativo focado em posicionamento e autoridade para o nicho de advocacia, com composição sofisticada, tons neutros e tipografia clean para gerar credibilidade e engajamento." },
  { id: 'bomdia', area: 'social', titulo: "Design de Engajamento", w: 1279, h: 1600,
    texto: "Criativo focado em marketing de comunidade e conexão diária para redes sociais, com elementos simbólicos e forte apelo emocional para gerar identificação e engajamento orgânico." },
  { id: 'brasil', area: 'campanha', titulo: "Destino Brasil", w: 1400, h: 788,
    texto: "Direção de arte e manipulação digital para o setor de turismo, integrando tipografia bold em perspectiva e reflexos realistas na água para uma identidade marcante e imersiva." },
  { id: 'pet', area: 'social', titulo: "Pet Care Design", w: 1080, h: 1080,
    texto: "Peça digital para o segmento pet, com elementos visuais temáticos, paleta vibrante e tipografia descontraída para gerar engajamento e clareza informativa." },
  { id: 'culto', area: 'social', titulo: "Design de Eventos", w: 1131, h: 1600,
    texto: "Material informativo para divulgação de eventos institucionais, com tipografia estilizada em neon e excelente hierarquia visual para dados como data, local e participantes." },
  { id: 'doritos', area: 'campanha', titulo: "Doritos Motion Campaign", w: 720, h: 1280, video: true,
    texto: "Animação publicitária (motion design) para engajamento e ativação de produto no segmento de snacks, com transições dinâmicas e gatilhos visuais de apetite." },
  { id: 'faturar', area: 'social', titulo: "Branding & Mentoria", w: 1080, h: 1080,
    texto: "Criativo focado em conversão e branding de autoridade para o nicho corporativo e jurídico, com identidade clean e tipografia de forte impacto para venda de mentorias." },
  { id: 'invista', area: 'campanha', titulo: "Fashion Campaign", w: 1279, h: 1600,
    texto: "Peça conceitual para o mercado de moda e vestuário urbano, com estética street style e intervenção tipográfica moderna para atração do público jovem." },
  { id: 'yara', area: 'social', titulo: "Yara Perfume Motion", w: 720, h: 1280, video: true,
    texto: "Criativo animado para o nicho de cosméticos e perfumaria, com paleta vibrante e moldura tipográfica em movimento circular para campanhas de lançamento." },
  { id: 'publico', area: 'social', titulo: "Estratégia de Público", w: 1080, h: 1350,
    texto: "Criativo educativo focado em autoridade digital e estratégias de engajamento, com camadas em opacidade sutil e forte legibilidade tipográfica." },
  { id: 'ipanema', area: 'campanha', titulo: "Ipanema Motion Campaign", w: 848, h: 480, video: true,
    texto: "Peça em motion design para o setor de turismo e aviação, combinando transições fluidas de elementos 3D e composição cinematográfica para ativação de marca." },
]
// peças que ficam na exposição 3D, na ordem do passeio
const EXPO = ['vogue', 'cafe', 'partiu', 'autoridade', 'brasil', 'sextou', 'invista', 'decada']

const LINHA = [
  ['2022', 'até 2024', 'Assistente administrativa (aprendiz)', 'GTfoods, Indianópolis, PR', 'Notas fiscais, planilhas e formulários eletrônicos, análise e consolidação de dados para apoiar decisões.'],
  ['2024', 'até hoje', 'Atendente de farmácia', 'Farmácia Farmavida, Indianópolis, PR', 'Atendimento, apoio às vendas e organização da loja. Também cria conteúdo e posts para o Instagram da empresa.'],
  ['2024', 'cursando', 'Publicidade e Propaganda', 'Graduação, UNIPAR', 'Estratégia de comunicação, posicionamento de marca, planejamento de marketing, direção de arte e campanhas.'],
  ['2025', 'concluído', 'Design Gráfico', 'Curso livre, Udemy', 'Identidade visual, tipografia, composição e diagramação para meios digitais e impressos.'],
  ['2025', 'concluído', 'Social Media e Branding', 'Curso livre, Senac', 'Gestão de redes sociais, construção de marca, cronograma editorial e análise de métricas.'],
  ['2026', 'concluído', 'Design Canva Descomplicado', 'Curso livre, Kiwify', 'Criação de artes profissionais no Canva, do zero, com técnicas avançadas da plataforma.'],
]
const MODOS = [
  ['Social media', 'sextou', 'Gestão estratégica de redes sociais, com foco em autoridade digital, engajamento do público e narrativas visuais.', '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.2 6.8h.01"/>'],
  ['Branding', 'portfolio', 'Identidades visuais modernas, memoráveis e alinhadas ao propósito da marca, para gerar conexão real.', '<path d="M12 3l2.7 6.3 6.8.6-5.2 4.5 1.6 6.6-5.9-3.5L6.100 21l1.600-6.600L2.500 9.900l6.800-.6z"/>'],
  ['Fotografia', 'acai', 'Imagens publicitárias para marcas e produtos, destacando diferenciais e agregando valor ao negócio.', '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.500"/>'],
  ['Marketing', 'academia', 'Estratégias digitais personalizadas para crescer no mercado, atrair clientes e se posicionar online.', '<path d="M3 17l6-6 4 4 8-8M15 7h6v6"/>'],
  ['Copywriting', 'faturar', 'Escrita persuasiva para campanhas, redes sociais e posicionamento, com foco em conversão.', '<path d="M4 20l4-1L19 8l-3-3L5 16zM14 7l3 3"/>'],
  ['Estratégia digital', 'publico', 'Planejamento de presença digital, autoridade de marca e soluções integradas para o ambiente online.', '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>'],
]
const CASOS = [
  { nome: 'A hora do café', id: 'cafe', gen: '<b>HORA DO CAFÉ</b><span>Venha tomar um café com a gente!</span><img src="assets/pecas/g-cafe.webp" alt=""><small>Peça já o seu: (99) 9999-9999</small>', alt: 'Post genérico: fundo branco, título Hora do café em letra comum e a foto da xícara',
    titulo: 'O café deixa de ser informação e vira vontade.', notas: [['Profundidade de foto', 'Os grãos desfocados na frente e no fundo criam a sensação de estar olhando por uma lente.'], ['Duas letras, uma hierarquia', 'A serifa discreta apresenta. A letra manuscrita, grande, entrega o momento.'], ['A cor vem do produto', 'O fundo usa o mesmo marrom do café, então a peça inteira parece quente.']] },
  { nome: 'Dia da pizza', id: 'pizza', gen: '<b>PIZZA</b><span>Está na hora de pedir a sua!</span><img src="assets/pecas/g-pizza.webp" alt=""><small>Ligue: (99) 9999-9999</small>', alt: 'Post genérico: fundo branco, título Pizza em vermelho e uma foto da pizza',
    titulo: 'A frase “está na hora” vira imagem.', notas: [['A ideia em um objeto só', 'A pizza é o mostrador do despertador. A mensagem é entendida antes da leitura.'], ['Camadas', 'O despertador passa na frente da palavra, e as folhas entram pelas bordas.'], ['Cores com motivo', 'Verde, branco e vermelho remetem à Itália sem precisar dizer.']] },
  { nome: 'Lembrete pet', id: 'pet', gen: '<b>LEMBRETE</b><img src="assets/pecas/g-pet.webp" alt=""><span>Realize o checkout do seu pet com a gente.</span><small>(99) 9999-9999</small>', alt: 'Post genérico: fundo azul claro, título Lembrete e foto do cachorro em um quadrado',
    titulo: 'Um aviso que dá vontade de ler.', notas: [['O personagem comanda', 'O cachorro sai do quadrado e fica entre as palavras, como se chamasse a atenção.'], ['Repetição que chama', 'A palavra repetida ao fundo cria ritmo, e o recado fica limpo dentro da caixa.'], ['Paleta com personalidade', 'Turquesa e roxo, com pegadas ao fundo, dão a cara do negócio.']] },
]
const FAIXA = ['Branding', 'Social media', 'Fotografia', 'Marketing digital', 'Copywriting', 'Identidade visual', 'Canva', 'Photoshop', 'CapCut', 'Instagram Ads', 'Direção de arte', 'Storytelling']
const ZAP = 'https://wa.me/5544984294424?text='

/* ================================ página ================================ */
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)]
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), fx = (p, a, b) => { const t = cl((p - a) / (b - a)); return t * t * (3 - 2 * t) }, mix = (a, b, t) => a + (b - a) * t
const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches, raiz = document.documentElement
const peca = id => PECAS.find(p => p.id === id), img = (p, g) => `assets/pecas/${p.id}${g ? '' : '-p'}.webp`
$('#ano').textContent = new Date().getFullYear()

/* conteúdo repetido */
$('#tira').innerHTML = LINHA.map(l => `<li class="q"><time>${l[0]}</time><small>${l[1]}</small><h3>${l[2]}</h3><small>${l[3]}</small><p>${l[4]}</p></li>`).join('') + '<li class="q"><h3>Currículo completo</h3><p>Formação, cursos, habilidades e experiências em PDF.</p><a class="bt" href="assets/curriculo-lorraini-paris.pdf" target="_blank" rel="noopener">Abrir currículo</a></li>'
$('#faixaT').innerHTML = [...FAIXA, ...FAIXA].map(f => `<span>${f}</span>`).join('')
$('#ops').innerHTML = ['Social media', 'Branding', 'Fotografia publicitária', 'Campanha', 'Outro'].map((o, i) => `<label><input type="radio" name="tipo" value="${o}"${i ? '' : ' checked'}><span>${o}</span></label>`).join('')
$('#miolo').innerHTML = '<svg viewBox="0 0 2064 1936"><use href="#lp"/></svg>'

/* títulos em foco */
const vigia = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('ok'); vigia.unobserve(e.target) } }), { threshold: .35 })
$$('.foca').forEach(e => vigia.observe(e))

/* menu e tema */
const topo = $('#topo'), abreM = $('#abre')
const menu = v => { raiz.classList.toggle('menu', v); abreM.setAttribute('aria-expanded', v); abreM.setAttribute('aria-label', v ? 'Fechar menu' : 'Abrir menu') }
abreM.onclick = () => menu(!raiz.classList.contains('menu')); $$('#menu a').forEach(a => a.addEventListener('click', () => menu(false))); addEventListener('keydown', e => e.key === 'Escape' && menu(false))
let cena = null
$('#tema').onclick = e => {
  const troca = () => { const t = raiz.dataset.theme === 'light' ? 'dark' : 'light'; raiz.dataset.theme = t; try { localStorage.setItem('lp-tema', t) } catch (_) {} cena && cena.tema(t === 'light'); pinta(true) }
  const b = e.currentTarget.getBoundingClientRect(); raiz.style.setProperty('--tx', b.left + 22 + 'px'); raiz.style.setProperty('--ty', b.top + 22 + 'px')
  document.startViewTransition && !calmo ? document.startViewTransition(troca) : troca()
}

/* peça aberta */
const ver = $('#ver'); let lista = PECAS, atual = 0
function mostra(i) {
  atual = (i + lista.length) % lista.length; const p = lista[atual]
  $('#verM').innerHTML = p.video ? `<video src="assets/pecas/${p.id}.mp4" poster="${img(p, 1)}" controls autoplay loop playsinline ${p.id === 'ipanema' ? '' : 'muted'}></video>` : `<img src="${img(p, 1)}" width="${p.w}" height="${p.h}" alt="${p.titulo}">`
  $('#verC').textContent = AREAS[p.area]; $('#verT').textContent = p.titulo; $('#verD').textContent = p.texto; $('#verN').textContent = `${atual + 1} de ${lista.length}`
  $('.ver-t').scrollTop = 0; $('#verW').href = ZAP + encodeURIComponent(`Olá, Lorraini! Vi a peça "${p.titulo}" no seu portfólio e quero algo nesse estilo.`)
  const o = $('#obtu'); o.classList.remove('vai'); void o.offsetWidth; o.classList.add('vai')
}
const abrePeca = (p, l = PECAS) => { lista = l; mostra(l.indexOf(p)); ver.open || ver.showModal() }
$('#fecha').onclick = () => ver.close(); $('#ant').onclick = () => mostra(atual - 1); $('#prox').onclick = () => mostra(atual + 1)
ver.addEventListener('click', e => e.target === ver && ver.close()); ver.addEventListener('close', () => $('#verM').innerHTML = ''); ver.addEventListener('keydown', e => { if (e.target.tagName === 'VIDEO') return; e.key === 'ArrowRight' && mostra(atual + 1); e.key === 'ArrowLeft' && mostra(atual - 1) })

{ let x0 = 0, y0 = 0; const m = $('#verM'); m.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY }, { passive: true })
  m.addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) mostra(atual + (dx < 0 ? 1 : -1)) }, { passive: true }) }

/* especialidades */
const disco = $('#disco'); let modo = 0, giro = 0, mexeu = false
disco.innerHTML = MODOS.map((m, i) => `<button style="--i:${i}" aria-pressed="false"><span><svg viewBox="0 0 24 24" aria-hidden="true">${m[3]}</svg>${m[0]}</span></button>`).join('')
function vaiModo(i, porGiro) {
  const n = ((i % 6) + 6) % 6; if (!porGiro) { let d = -n * 60 - giro; d = ((d + 180) % 360 + 360) % 360 - 180; giro += d }
  disco.style.setProperty('--g', giro + 'deg'); if (n === modo && $('#telaI').firstChild) return; modo = n
  const m = MODOS[n], p = peca(m[1]); $$('button', disco).forEach((b, k) => b.setAttribute('aria-pressed', k === n)); $('#telaI').innerHTML = `<img src="${img(p, 1)}" alt="Exemplo: ${p.titulo}">`; $('#telaH').textContent = m[0]; $('#telaP').textContent = m[2]
}
vaiModo(0)
const raioD = () => disco.style.setProperty('--r', disco.offsetWidth * .345 + 'px'); raioD()
{ let a0 = 0, g0 = 0, pega = false, andou = 0
  const ang = e => { const b = disco.parentNode.getBoundingClientRect(); return Math.atan2(e.clientY - b.top - b.height / 2, e.clientX - b.left - b.width / 2) * 180 / Math.PI }
  disco.addEventListener('pointerdown', e => { pega = true; mexeu = true; andou = 0; a0 = ang(e); g0 = giro })
  addEventListener('pointermove', e => { if (!pega) return; let d = ang(e) - a0; d = ((d + 180) % 360 + 360) % 360 - 180; a0 = ang(e); andou += Math.abs(d); if (andou > 4) { disco.classList.add('pega'); giro += d; vaiModo(Math.round(-giro / 60), true) } })
  const solta = () => { if (!pega) return; pega = false; disco.classList.remove('pega'); if (andou > 4) { giro = Math.round(giro / 60) * 60; vaiModo(Math.round(-giro / 60), true) } }
  addEventListener('pointerup', solta); addEventListener('pointercancel', solta)
  $$('button', disco).forEach((b, i) => b.addEventListener('click', () => { if (andou <= 4 || !b.matches(':active')) { mexeu = true; if (andou <= 4) vaiModo(i) } andou = 0 })) }
let vendoModos = false; new IntersectionObserver(e => vendoModos = e[0].isIntersecting, { threshold: .4 }).observe($('.modos-g'))
if (!calmo) setInterval(() => vendoModos && !mexeu && !document.hidden && vaiModo(modo + 1), 3800)

/* antes e depois */
const comp = $('#comp'), faixa = $('#faixa'); let caso = 0, varre = 0, tocou = false
$('#casos').innerHTML = CASOS.map((c, i) => `<button role="tab" aria-selected="${!i}">${c.nome}</button>`).join('')
function corte(v) { faixa.value = v; comp.style.setProperty('--c', v + '%'); $('.e2').style.opacity = v > 32 ? 1 : 0; $('.e1').style.opacity = v < 68 ? 1 : 0; $$('#notas li').forEach((l, i) => l.classList.toggle('on', v > 30 + i * 22)) }
function vaiCaso(i) {
  caso = i; const c = CASOS[i], p = peca(c.id); comp.style.setProperty('--a', p.w / p.h); $('#gen').className = 'lado gen g-' + c.id; $('#gen').innerHTML = c.gen; $('#gen').setAttribute('role', 'img'); $('#gen').setAttribute('aria-label', c.alt); $('#arte').innerHTML = `<img src="${img(p, 1)}" alt="${p.titulo}, criada por Lorraini Paris">`
  $('#notaH').textContent = c.titulo; $('#notas').innerHTML = c.notas.map(n => `<li><b>${n[0]}</b><span>${n[1]}</span></li>`).join(''); $$('#casos button').forEach((b, k) => { b.setAttribute('aria-selected', k === i); b.tabIndex = k === i ? 0 : -1 }); corte(0); revela()
}
function revela() { // mostra o genérico, espera, e a peça dela entra
  cancelAnimationFrame(varre); if (!viuComp) return; if (calmo) return corte(55)
  const t0 = performance.now(); const f = t => { const s = (t - t0) / 1000, v = s < 1.3 ? 0 : s < 3.4 ? 100 * fx(s, 1.3, 3.4) : s < 4.6 ? 100 : mix(100, 62, fx(s, 4.6, 5.6)); corte(v); if (s < 5.6) varre = requestAnimationFrame(f) }; varre = requestAnimationFrame(f)
}
let viuComp = false; const oc = new IntersectionObserver(e => { if (e[0].isIntersecting) { viuComp = true; oc.disconnect(); revela() } }, { threshold: .55 })
$$('#casos button').forEach((b, i) => { b.onclick = () => vaiCaso(i); b.onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { const n = (i + d + 3) % 3; vaiCaso(n); $$('#casos button')[n].focus() } } })
vaiCaso(0); oc.observe(comp); faixa.addEventListener('input', () => { cancelAnimationFrame(varre); corte(+faixa.value) }); faixa.addEventListener('pointerdown', () => cancelAnimationFrame(varre))

/* mural */
const ul = $('#pecas'), mais = $('#mais'); let filtro = '', tudo = false
// todas as capas têm o mesmo formato 4:5; peça de outro formato aparece inteira, com a própria arte desfocada ao fundo
const cheia = p => Math.abs(p.w / p.h - .8) < .03
ul.innerHTML = PECAS.map((p, i) => `<li class="p"><button data-i="${i}"><span class="capa${cheia(p) ? '' : ' solta'}">${cheia(p) ? '' : `<img class="eco" src="${img(p)}" loading="lazy" alt="">`}<img src="${img(p)}" width="${p.w}" height="${p.h}" loading="lazy" alt="">${p.video ? '<i class="tocar"></i>' : ''}</span><h3>${p.titulo}</h3><small>${AREAS[p.area]}${p.video ? ', vídeo' : ''}</small></button></li>`).join('')
const lis = $$('.p', ul), vis = () => PECAS.filter(p => !filtro || p.area === filtro)
function arruma() {
  const w = ul.clientWidth, c = w < 640 ? 2 : w < 1000 ? 3 : 4, vx = w < 640 ? 14 : 24, vy = w < 640 ? 26 : 38, lw = (w - vx * (c - 1)) / c, inicio = c === 3 ? 9 : 8
  lis.forEach(l => l.style.width = lw + 'px'); const hs = lis.map(l => l.offsetHeight), todos = vis(), aparece = filtro || tudo ? todos : todos.slice(0, inicio); let y = 0
  lis.forEach((l, i) => l.classList.toggle('fora', !aparece.includes(PECAS[i])))
  for (let k = 0; k < aparece.length; k += c) { const fila = aparece.slice(k, k + c).map(p => PECAS.indexOf(p)); fila.forEach((i, x) => lis[i].style.transform = `translate(${x * (lw + vx)}px,${y}px)`); y += Math.max(...fila.map(i => hs[i])) + vy }
  ul.style.height = Math.max(0, y - vy) + 'px'; mais.hidden = !!filtro; mais.textContent = tudo ? 'Mostrar menos' : `Ver todas as ${PECAS.length} peças`
}
mais.onclick = () => { tudo = !tudo; arruma(); if (!tudo) $('#mural').scrollIntoView() }
ul.addEventListener('click', e => { const b = e.target.closest('button'); b && abrePeca(PECAS[b.dataset.i], vis()) })
$('#filtros').innerHTML = [['', 'Todos'], ...Object.entries(AREAS)].map(([k, n]) => `<button data-f="${k}" aria-pressed="${!k}">${n} (${PECAS.filter(p => !k || p.area === k).length})</button>`).join('')
$$('#filtros button').forEach(b => b.onclick = () => { filtro = b.dataset.f; $$('#filtros button').forEach(x => x.setAttribute('aria-pressed', x === b)); arruma(); $('#filtros').scrollTo({ left: b.offsetLeft - 60, behavior: 'smooth' }); $('#aviso').textContent = vis().length + ' peças' })
document.fonts && document.fonts.ready.then(() => { arruma(); mede() })

/* em movimento */
$('#ilha').innerHTML = ['ipanema', 'doritos', 'yara'].map(id => { const p = peca(id); return `<div class="mon"><video src="assets/pecas/${id}.mp4" poster="${img(p, 1)}" width="${p.w}" height="${p.h}" muted loop playsinline preload="none"></video><i class="barra"></i><div><h3>${p.titulo}</h3>${id === 'ipanema' ? '<button data-som>Ligar som</button>' : ''}<button data-pausa>Pausar</button></div></div>` }).join('')
$$('.mon').forEach(m => { const v = $('video', m), b = $('[data-pausa]', m), s = $('[data-som]', m); let quer = !calmo
  const rot = () => b.textContent = v.paused ? 'Tocar' : 'Pausar'; v.onplay = v.onpause = rot; rot()
  new IntersectionObserver(e => e[0].isIntersecting && quer ? v.play().catch(() => {}) : v.pause(), { threshold: .3 }).observe(v)
  b.onclick = () => { quer = v.paused; quer ? v.play().catch(() => {}) : v.pause() }; if (s) s.onclick = () => { v.muted = !v.muted; s.textContent = v.muted ? 'Ligar som' : 'Desligar som' }
  v.ontimeupdate = () => v.duration && m.style.setProperty('--t', v.currentTime / v.duration) })

/* botão de conversa: aparece depois da abertura e sai da frente no corredor e no contato */
{ const fala = $('#fala'), ocupa = new Set(), o = new IntersectionObserver(es => { es.forEach(e => ocupa[e.isIntersecting ? 'add' : 'delete'](e.target)); fala.classList.toggle('ok', !ocupa.size) }, { rootMargin: '-20% 0px' }); [$('.plano'), $('#expoP'), $('#contato'), $('.pe')].forEach(e => o.observe(e)) }

/* contato */
$('#forma').onsubmit = e => { e.preventDefault(); const d = new FormData(e.target); window.open(ZAP + encodeURIComponent(`Olá, Lorraini! Meu nome é ${d.get('nome').trim()}.\nPreciso de: ${d.get('tipo')}.\n\n${d.get('msg').trim()}`), '_blank', 'noopener') }

/* ================================ câmera e rolagem ================================ */
const palco = $('#palco'), plano = $('.plano'), foto = $('#foto'), visor = $('#visor'), flash = $('#flash'), abertura = $('#abertura'), l1 = $('#lugar1'), l2 = $('#lugar2'), expo = $('#projetos'), expoP = $('#expoP'), filme = $('#trajetoria'), tira = $('#tira'), redes = $('#redes')
const obras = EXPO.map(peca), cv = document.createElement('canvas')
try { cena = window.criaCena(cv, { estudio: 'assets/estudio.webp', quadros: obras.map(p => ({ src: img(p, innerWidth > 860), w: p.w, h: p.h })), aoCarregar: () => pinta(true) }); l1.append(cv); cena.tema(raiz.dataset.theme === 'light') } catch (e) { raiz.classList.add('sem3d'); expo.id = 'exposicao'; $('#mural').id = 'projetos' }
$('#contas').innerHTML = obras.map(() => '<li></li>').join('')
let livre = .5, W = 0, H = 0, sobra = 0, pp = 0, pe = 0, pf = 0, obra = -1, clicou = false, ultY = 0
function mede() {
  W = innerWidth; H = palco.offsetHeight; livre = abertura.offsetTop / H; cena && cena.tamanho(palco.clientWidth, H); raioD(); arruma()
  sobra = W > 860 ? Math.max(0, tira.scrollWidth - W) : 0; filme.style.height = sobra && !calmo ? H + sobra * 1.05 + 'px' : ''
  if (calmo) $('#rolo').style.overflowX = 'auto'
}
const prog = (e, h) => { const b = e.getBoundingClientRect(); return cl(-b.top / Math.max(1, b.height - (h || H))) }
function legenda(i) { if (i === obra) return; obra = i; $('#legC').textContent = AREAS[obras[i].area]; $('#legT').textContent = obras[i].titulo; $$('#contas li').forEach((l, k) => l.classList.toggle('on', k === i)) }
$('#legB').onclick = () => abrePeca(obras[obra], obras)
l2.addEventListener('click', e => { const b = l2.getBoundingClientRect(), i = cena ? cena.toca((e.clientX - b.left) / b.width, (e.clientY - b.top) / b.height) : -1; i >= 0 && abrePeca(obras[i], obras) })
legenda(0)

function pinta(ja) {
  const t = calmo ? 0 : performance.now() / 1000, y = scrollY, cel = W <= 860, deitado = H < 500 && W > H
  const bp = plano.getBoundingClientRect(), be = expo.getBoundingClientRect(), k = ja || calmo ? 1 : .14
  // trecho em que o palco fica preso
  const alvo = cl(-bp.top / Math.max(1, bp.height - H - (cel ? $('#sobre').offsetHeight - H * 0 : 0))); pp += (alvo - pp) * k; if (Math.abs(alvo - pp) < .0002) pp = alvo
  if (bp.bottom > -50) {
    const p = pp, cam = cl(p / .6), noQuadro = fx(p, .57, .6), some = fx(p, .05, .2)
    abertura.style.opacity = 1 - some; abertura.style.transform = deitado ? `translateY(-50%) translateX(${-some * 90}px)` : `translateY(${cel ? -some * 60 : 0}px)` + (cel ? '' : ` translateY(-46%) translateX(${-some * 90}px)`); abertura.style.visibility = $('#desca').style.visibility = some > .98 ? 'hidden' : ''; $('#desca').style.opacity = 1 - some
    palco.style.setProperty('--veu', 1 - fx(p, .1, .35))
    foto.style.visibility = noQuadro > 0 || !cena ? 'visible' : 'hidden'; foto.style.opacity = cena ? noQuadro : fx(p, .2, .4)
    visor.style.opacity = fx(p, .58, .64) * (1 - fx(p, .715, .73)); visor.style.setProperty('--fs', mix(1.7, 1, fx(p, .6, .68)))
    { const ei = 2000 / 1125, ew = Math.max(W, H * ei), eh = ew / ei, v = visor.getBoundingClientRect(), o = palco.getBoundingClientRect().top; visor.style.setProperty('--fx', .757 * ew - (ew - W) * .79 - v.left + 'px'); visor.style.setProperty('--fy', .178 * eh - (eh - H) * .3 - (v.top - o) + 'px'); visor.style.setProperty('--ft', eh * .165 + 'px') }
    if (p > .72 && !clicou) { clicou = true; if (!calmo && !ja) flash.animate([{ opacity: 0 }, { opacity: .95, offset: .15 }, { opacity: 0 }], { duration: 520, easing: 'ease-out' }) } if (p < .7) clicou = false
    const e = cel ? 0 : fx(p, .73, .85), mw = Math.min(W * .4, 620), mh = Math.min(H * .76, mw * 1.22), ml = Math.max(W * .05, (W - 1480) / 2 + 84)
    foto.style.left = mix(0, ml, e) + 'px'; foto.style.top = mix(0, (H - mh) / 2 + H * .03, e) + 'px'; foto.style.width = mix(W, mh / 1.22, e) + 'px'; foto.style.height = mix(H, mh, e) + 'px'; foto.style.right = foto.style.bottom = 'auto'; foto.style.setProperty('--mold', e * 14 + 'px'); $('.sobre-t').style.opacity = cel ? '' : fx(p, .84, .93); foto.style.transform = `rotate(${-e * 1.6}deg)`
    const cobre = p > .59; l1.style.visibility = cobre ? 'hidden' : ''; redes.style.visibility = p > .5 ? 'hidden' : ''; $('.redes-cor').style.visibility = p > .5 ? 'hidden' : ''
    topo.classList.toggle('sobre-foto', p > .44 && p < (cel ? 1.01 : .76) && bp.bottom > H * .5 && !(cel && $('#sobre').getBoundingClientRect().top < 40))
    if (cena && !cobre) { cv.parentNode !== l1 && l1.append(cv); cena.camera(cam, t, livre) }
  } else topo.classList.remove('sobre-foto')
  if (!calmo && bp.bottom > 0 && pp < .5 && !document.hidden) redes.paused && redes.play().catch(() => {}); else redes.pause()
  if (sobra && !calmo) { const a = prog(filme); pf += (a - pf) * k; tira.style.transform = `translateX(${-pf * sobra}px) rotate(-1.2deg)`; const c = W * mix(.28, .72, pf); $$('.q', tira).forEach(q => { const b = q.getBoundingClientRect(); q.classList.toggle('foco', b.left <= c && b.right > c) }) }
  else $$('.q', tira).forEach(q => { const b = q.getBoundingClientRect(); q.classList.toggle('foco', b.left < W / 2 && b.right > W / 2) })
  if (cena && be.top < H && be.bottom > 0) { const a = prog(expo); pe += (a - pe) * (ja ? 1 : calmo ? 1 : .1); cv.parentNode !== l2 && l2.append(cv); legenda(cena.corredor(pe, t)); const fr = pe * (obras.length - 1), o = 1 - fx(Math.abs(fr - Math.round(fr)), .2, .4); $('#legenda').style.opacity = cel ? 1 : o; $('.expo-t').style.opacity = cel ? 1 : o }
  topo.classList.toggle('cheio', bp.bottom < H * .9 || (cel && $('#sobre').getBoundingClientRect().top < 70)); if (Math.abs(y - ultY) > 6) { topo.classList.toggle('some', y > ultY && bp.bottom < 0 && !raiz.classList.contains('menu')); ultY = y }
}
const secs = $$('#menu a').map(a => [a, $(a.hash)])
addEventListener('scroll', () => { let on = null; secs.forEach(([a, s]) => { if (s.getBoundingClientRect().top < innerHeight * .45) on = a }); secs.forEach(([a]) => a.classList.toggle('on', a === on)) }, { passive: true })
let ultW = innerWidth; addEventListener('resize', () => { if (innerWidth === ultW && matchMedia('(pointer:coarse)').matches) return; ultW = innerWidth; mede(); pinta(true) })
mede(); pinta(true)
if (window.__parado) window.__pinta = () => { mede(); pinta(true) }
else (function laco() { document.hidden || pinta(false); requestAnimationFrame(laco) })()
if (cena) (window.requestIdleCallback || setTimeout)(() => cena.prepara(), { timeout: 4000 })
