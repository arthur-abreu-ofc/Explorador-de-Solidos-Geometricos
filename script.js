// Paleta de cores compartilhada entre o modelo 3D e a planificação 2D
const CORES = {
  frente: '#10b981',
  tras: '#34d399',
  esquerda: '#f59e0b',
  direita: '#fbbf24',
  baseSuperior: '#60a5fa',
  baseInferior: '#3b82f6',
  lateralCurva: '#ec4899'
};

const DADOS_SOLIDOS = {
  cubo: {
    nome: 'Cubo',
    descricao: 'Sólido geométrico formado por 6 faces quadradas de mesmas dimensões. Todas as suas 12 arestas possuem o mesmo comprimento, e seus 8 vértices representam os pontos de encontro entre três faces. Sua planificação é composta por 6 quadrados congruentes.',
    parametros: [
      { id: 'lado', nome: 'Aresta (a)', min: 1.5, max: 5, passo: 0.5, valor: 3, unidade: 'cm' }
    ],
    calcular: ({ lado }) => ({
      'Faces': '6',
      'Arestas': '12',
      'Vértices': '8',
      'Área Total': `${(6 * lado * lado).toFixed(1)} cm²`,
      'Volume': `${(lado ** 3).toFixed(1)} cm³`
    })
  },

  paralelepipedo: {
    nome: 'Paralelepípedo Retangular',
    descricao: 'Sólido geométrico formado por 6 faces retangulares, organizadas em 3 pares de faces opostas e iguais. Suas dimensões são determinadas pela largura, altura e comprimento. Possui 12 arestas e 8 vértices. Sua planificação apresenta 6 retângulos que representam as faces do sólido.',
    parametros: [
      { id: 'largura', nome: 'Largura (L)', min: 1.5, max: 6, passo: 0.5, valor: 4.5, unidade: 'cm' },
      { id: 'altura', nome: 'Altura (H)', min: 1.5, max: 5, passo: 0.5, valor: 2.5, unidade: 'cm' },
      { id: 'profundidade', nome: 'Comprimento (C)', min: 1.5, max: 5, passo: 0.5, valor: 3, unidade: 'cm' }
    ],
    calcular: ({ largura, altura, profundidade }) => ({
      'Faces': '6',
      'Arestas': '12',
      'Vértices': '8',
      'Área Total': `${(2 * (largura * altura + largura * profundidade + altura * profundidade)).toFixed(1)} cm²`,
      'Volume': `${(largura * altura * profundidade).toFixed(1)} cm³`
    })
  },

  cilindro: {
    nome: 'Cilindro',
    descricao: 'Sólido geométrico com duas bases circulares paralelas e congruentes, conectadas por uma superfície lateral curva. Sua planificação é composta por dois círculos, correspondentes às bases, e um retângulo cuja largura equivale ao comprimento da circunferência da base e cuja altura corresponde à altura do cilindro.',
    parametros: [
      { id: 'raio', nome: 'Raio (r)', min: 1, max: 3, passo: 0.2, valor: 1.6, unidade: 'cm' },
      { id: 'altura', nome: 'Altura (h)', min: 1.5, max: 5, passo: 0.5, valor: 3.5, unidade: 'cm' }
    ],
    calcular: ({ raio, altura }) => ({
      'Bases Planas': '2',
      'Superfície Curva': '1',
      'Vértices': '0',
      'Área Total': `${(2 * Math.PI * raio * (raio + altura)).toFixed(1)} cm²`,
      'Volume': `${(Math.PI * raio * raio * altura).toFixed(1)} cm³`
    })
  },

  cone: {
    nome: 'Cone',
    descricao: 'Sólido geométrico com uma base circular e uma superfície lateral curva que converge para um único ponto, chamado vértice. A distância entre o vértice e o centro da base corresponde à altura, enquanto a geratriz representa a distância entre o vértice e qualquer ponto da borda da base. Sua planificação é formada por um círculo e um setor circular, cujo raio corresponde à geratriz e cujo arco possui o mesmo comprimento da circunferência da base.',
    parametros: [
      { id: 'raio', nome: 'Raio (r)', min: 1, max: 3, passo: 0.2, valor: 2, unidade: 'cm' },
      { id: 'altura', nome: 'Altura (h)', min: 1.5, max: 5, passo: 0.5, valor: 3.5, unidade: 'cm' }
    ],
    calcular: ({ raio, altura }) => {
      const g = Math.hypot(raio, altura);

      return {
        'Base': '1',
        'Vértices': '1',
        'Geratriz (g)': `${g.toFixed(1)} cm`,
        'Área Total': `${(Math.PI * raio * (raio + g)).toFixed(1)} cm²`,
        'Volume': `${((Math.PI * raio * raio * altura) / 3).toFixed(1)} cm³`
      };
    }
  },

  prismaTriangular: {
    nome: 'Prisma Triangular',
    descricao: 'Poliedro formado por duas bases triangulares paralelas e congruentes, conectadas por três faces laterais retangulares. Possui 5 faces, 9 arestas e 6 vértices. Neste modelo, as bases são triângulos equiláteros, e sua planificação apresenta três retângulos alinhados e dois triângulos posicionados em lados opostos da estrutura.',
    parametros: [
      { id: 'ladoBase', nome: 'Lado do Triângulo (b)', min: 2, max: 5, passo: 0.5, valor: 3, unidade: 'cm' },
      { id: 'altura', nome: 'Altura (h)', min: 2, max: 5, passo: 0.5, valor: 3.5, unidade: 'cm' }
    ],
    calcular: ({ ladoBase, altura }) => {
      const areaBase = (ladoBase * ladoBase * Math.sqrt(3)) / 4;

      return {
        'Faces': '5',
        'Arestas': '9',
        'Vértices': '6',
        'Área Total': `${(2 * areaBase + 3 * ladoBase * altura).toFixed(1)} cm²`,
        'Volume': `${(areaBase * altura).toFixed(1)} cm³`
      };
    }
  }
};

let solidoAtual = 'cubo';
let valoresAtuais = {};

const container3D = document.getElementById('canvas-3d-container');
const containerPlan = document.getElementById('planificacao-container');

// Configuração do Three.js (3D)
const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
  45,
  container3D.clientWidth / container3D.clientHeight,
  0.1,
  100
);

camera.position.set(5, 4, 6);

const renderer = new THREE.WebGLRenderer({
  antialias: true,
  alpha: true
});

renderer.setSize(container3D.clientWidth, container3D.clientHeight);
container3D.appendChild(renderer.domElement);

const controls = new THREE.OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;

scene.add(new THREE.AmbientLight(0xffffff, 0.85));

const light = new THREE.DirectionalLight(0xffffff, 0.8);
light.position.set(5, 10, 7);
scene.add(light);

let grupo3D = new THREE.Group();
scene.add(grupo3D);

function corMat(hex) {
  return new THREE.MeshStandardMaterial({
    color: hex,
    roughness: 0.4,
    side: THREE.DoubleSide
  });
}

// Renderiza a figura 3D
function atualizar3D() {
  while (grupo3D.children.length > 0) {
    grupo3D.remove(grupo3D.children[0]);
  }

  let mesh;

  if (solidoAtual === 'cubo' || solidoAtual === 'paralelepipedo') {

    const w = solidoAtual === 'cubo'
      ? valoresAtuais.lado
      : valoresAtuais.largura;

    const h = solidoAtual === 'cubo'
      ? valoresAtuais.lado
      : valoresAtuais.altura;

    const d = solidoAtual === 'cubo'
      ? valoresAtuais.lado
      : valoresAtuais.profundidade;

    mesh = new THREE.Mesh(
      new THREE.BoxGeometry(w, h, d),
      [
        corMat(CORES.direita),
        corMat(CORES.esquerda),
        corMat(CORES.baseSuperior),
        corMat(CORES.baseInferior),
        corMat(CORES.frente),
        corMat(CORES.tras)
      ]
    );

    grupo3D.add(mesh);

    grupo3D.add(
      new THREE.LineSegments(
        new THREE.EdgesGeometry(mesh.geometry),
        new THREE.LineBasicMaterial({ color: 0x0f172a })
      )
    );

  } else if (solidoAtual === 'cilindro') {

    mesh = new THREE.Mesh(
      new THREE.CylinderGeometry(
        valoresAtuais.raio,
        valoresAtuais.raio,
        valoresAtuais.altura,
        32
      ),
      [
        corMat(CORES.lateralCurva),
        corMat(CORES.baseSuperior),
        corMat(CORES.baseInferior)
      ]
    );

    grupo3D.add(mesh);

    grupo3D.add(
      new THREE.LineSegments(
        new THREE.EdgesGeometry(mesh.geometry),
        new THREE.LineBasicMaterial({ color: 0x0f172a })
      )
    );

  } else if (solidoAtual === 'cone') {

    const { raio, altura } = valoresAtuais;

    const geoLateral = new THREE.ConeGeometry(
      raio,
      altura,
      48,
      1,
      true
    );

    const meshLateral = new THREE.Mesh(
      geoLateral,
      corMat(CORES.lateralCurva)
    );

    const geoBase = new THREE.CircleGeometry(raio, 48);
    geoBase.rotateX(Math.PI / 2);

    const meshBase = new THREE.Mesh(
      geoBase,
      corMat(CORES.baseInferior)
    );

    meshBase.position.y = -altura / 2;

    const bordaBase = new THREE.LineSegments(
      new THREE.EdgesGeometry(geoBase),
      new THREE.LineBasicMaterial({ color: 0x0f172a })
    );

    bordaBase.position.y = -altura / 2;

    grupo3D.add(meshLateral);
    grupo3D.add(meshBase);
    grupo3D.add(bordaBase);

  } else if (solidoAtual === 'prismaTriangular') {

    const r = valoresAtuais.ladoBase / Math.sqrt(3);

    const geo = new THREE.CylinderGeometry(
      r,
      r,
      valoresAtuais.altura,
      3
    );

    geo.rotateY(Math.PI / 3);

    mesh = new THREE.Mesh(
      geo,
      [
        corMat(CORES.frente),
        corMat(CORES.direita),
        corMat(CORES.esquerda),
        corMat(CORES.baseSuperior),
        corMat(CORES.baseInferior)
      ]
    );

    grupo3D.add(mesh);

    grupo3D.add(
      new THREE.LineSegments(
        new THREE.EdgesGeometry(geo),
        new THREE.LineBasicMaterial({ color: 0x0f172a })
      )
    );
  }
}

// Renderiza a planificação 2D
function atualizarPlanificacao() {
  const pad = 20;

  if (solidoAtual === 'cubo' || solidoAtual === 'paralelepipedo') {

    const L = solidoAtual === 'cubo'
      ? valoresAtuais.lado
      : valoresAtuais.largura;

    const H = solidoAtual === 'cubo'
      ? valoresAtuais.lado
      : valoresAtuais.altura;

    const C = solidoAtual === 'cubo'
      ? valoresAtuais.lado
      : valoresAtuais.profundidade;

    const esc = 34;

    const w = L * esc;
    const h = H * esc;
    const c = C * esc;

    const totalW = c + w + c + w;
    const totalH = c + h + c;

    const svgW = totalW + pad * 2;
    const svgH = totalH + pad * 2;

    containerPlan.innerHTML = `
      <svg viewBox="0 0 ${svgW} ${svgH}" style="width: 100%; max-width: 480px; height: auto; display: block; margin: auto;">

        <rect x="${pad + c}" y="${pad}" width="${w}" height="${c}" fill="${CORES.baseSuperior}" stroke="#0f172a" stroke-width="2"/>
        <text x="${pad + c + w / 2}" y="${pad + c / 2}" dominant-baseline="middle" text-anchor="middle" font-size="11" font-weight="bold" fill="#0f172a">Topo</text>

        <rect x="${pad}" y="${pad + c}" width="${c}" height="${h}" fill="${CORES.esquerda}" stroke="#0f172a" stroke-width="2"/>
        <text x="${pad + c / 2}" y="${pad + c + h / 2}" dominant-baseline="middle" text-anchor="middle" font-size="10" font-weight="bold" fill="#0f172a">Esq</text>

        <rect x="${pad + c}" y="${pad + c}" width="${w}" height="${h}" fill="${CORES.frente}" stroke="#0f172a" stroke-width="2"/>
        <text x="${pad + c + w / 2}" y="${pad + c + h / 2}" dominant-baseline="middle" text-anchor="middle" font-size="11" font-weight="bold" fill="#fff">Frente</text>

        <rect x="${pad + c + w}" y="${pad + c}" width="${c}" height="${h}" fill="${CORES.direita}" stroke="#0f172a" stroke-width="2"/>
        <text x="${pad + c + w + c / 2}" y="${pad + c + h / 2}" dominant-baseline="middle" text-anchor="middle" font-size="10" font-weight="bold" fill="#0f172a">Dir</text>

        <rect x="${pad + c + w + c}" y="${pad + c}" width="${w}" height="${h}" fill="${CORES.tras}" stroke="#0f172a" stroke-width="2"/>
        <text x="${pad + c + w + c + w / 2}" y="${pad + c + h / 2}" dominant-baseline="middle" text-anchor="middle" font-size="11" font-weight="bold" fill="#0f172a">Trás</text>

        <rect x="${pad + c}" y="${pad + c + h}" width="${w}" height="${c}" fill="${CORES.baseInferior}" stroke="#0f172a" stroke-width="2"/>
        <text x="${pad + c + w / 2}" y="${pad + c + h + c / 2}" dominant-baseline="middle" text-anchor="middle" font-size="11" font-weight="bold" fill="#fff">Base</text>

      </svg>`;

  } else if (solidoAtual === 'cilindro') {

    const { raio, altura } = valoresAtuais;

    const esc = 30;
    const r = raio * esc;
    const h = altura * esc;
    const circ = 2 * Math.PI * raio * esc;

    const totalW = circ;
    const totalH = 4 * r + h;

    const svgW = totalW + pad * 2;
    const svgH = totalH + pad * 2;

    const cx = svgW / 2;

    containerPlan.innerHTML = `
      <svg viewBox="0 0 ${svgW} ${svgH}" style="width: 100%; max-width: 420px; height: auto; display: block; margin: auto;">

        <circle cx="${cx}" cy="${pad + r}" r="${r}" fill="${CORES.baseSuperior}" stroke="#0f172a" stroke-width="2"/>
        <text x="${cx}" y="${pad + r}" dominant-baseline="middle" text-anchor="middle" font-size="11" font-weight="bold" fill="#0f172a">Topo</text>

        <rect x="${(svgW - circ) / 2}" y="${pad + 2 * r}" width="${circ}" height="${h}" fill="${CORES.lateralCurva}" stroke="#0f172a" stroke-width="2"/>
        <text x="${cx}" y="${pad + 2 * r + h / 2}" dominant-baseline="middle" text-anchor="middle" font-size="11" font-weight="bold" fill="#fff">Lateral (2·π·r)</text>

        <circle cx="${cx}" cy="${pad + 3 * r + h}" r="${r}" fill="${CORES.baseInferior}" stroke="#0f172a" stroke-width="2"/>
        <text x="${cx}" y="${pad + 3 * r + h}" dominant-baseline="middle" text-anchor="middle" font-size="11" font-weight="bold" fill="#fff">Base</text>

      </svg>`;

  } else if (solidoAtual === 'cone') {

    const { raio, altura } = valoresAtuais;

    // Planificação correta: setor circular com raio g e arco 2πr.
    const g = Math.hypot(raio, altura);
    const angulo = (2 * Math.PI * raio) / g;

    const esc = 34;

    const gPx = g * esc;
    const rPx = raio * esc;

    const halfAngle = angulo / 2;

    const startA = Math.PI / 2 - halfAngle;
    const endA = Math.PI / 2 + halfAngle;

    const larguraSetor = angulo > Math.PI
      ? 2 * gPx
      : 2 * gPx * Math.sin(halfAngle);

    const espacamento = 24;

    const larguraConteudo = Math.max(
      larguraSetor,
      2 * rPx
    );

    const svgW = larguraConteudo + pad * 2;
    const svgH = gPx + espacamento + 2 * rPx + pad * 2;

    const apexX = svgW / 2;
    const apexY = pad;

    const x1 = apexX + gPx * Math.cos(startA);
    const y1 = apexY + gPx * Math.sin(startA);

    const x2 = apexX + gPx * Math.cos(endA);
    const y2 = apexY + gPx * Math.sin(endA);

    const largeArc = angulo > Math.PI ? 1 : 0;

    const baseCy = apexY + gPx + espacamento + rPx;

    containerPlan.innerHTML = `
      <svg viewBox="0 0 ${svgW} ${svgH}" style="width: 100%; max-width: 400px; height: auto; display: block; margin: auto;">

        <path
          d="M ${apexX} ${apexY} L ${x1} ${y1} A ${gPx} ${gPx} 0 ${largeArc} 1 ${x2} ${y2} Z"
          fill="${CORES.lateralCurva}"
          stroke="#0f172a"
          stroke-width="2"
        />

        <text
          x="${apexX}"
          y="${apexY + gPx * 0.55}"
          dominant-baseline="middle"
          text-anchor="middle"
          font-size="12"
          font-weight="bold"
          fill="#fff"
        >Setor circular (área lateral)</text>

        <circle
          cx="${apexX}"
          cy="${baseCy}"
          r="${rPx}"
          fill="${CORES.baseInferior}"
          stroke="#0f172a"
          stroke-width="2"
        />

        <text
          x="${apexX}"
          y="${baseCy}"
          dominant-baseline="middle"
          text-anchor="middle"
          font-size="11"
          font-weight="bold"
          fill="#fff"
        >Base circular</text>

      </svg>`;

  } else if (solidoAtual === 'prismaTriangular') {

    const { ladoBase, altura } = valoresAtuais;

    const esc = 32;

    const b = ladoBase * esc;
    const h = altura * esc;
    const hTri = (b * Math.sqrt(3)) / 2;

    const totalW = 3 * b;
    const totalH = h + 2 * hTri;

    const svgW = totalW + pad * 2;
    const svgH = totalH + pad * 2;

    const x1 = pad + b;
    const x2 = pad + 2 * b;
    const xMid = pad + 1.5 * b;

    const yTopRect = pad + hTri;
    const yBotRect = pad + hTri + h;

    containerPlan.innerHTML = `
      <svg viewBox="0 0 ${svgW} ${svgH}" style="width: 100%; max-width: 440px; height: auto; display: block; margin: auto;">

        <polygon points="${x1},${yTopRect} ${x2},${yTopRect} ${xMid},${pad}" fill="${CORES.baseSuperior}" stroke="#0f172a" stroke-width="2"/>
        <text x="${xMid}" y="${pad + hTri * 0.6}" dominant-baseline="middle" text-anchor="middle" font-size="10" font-weight="bold" fill="#0f172a">Topo</text>

        <rect x="${pad}" y="${yTopRect}" width="${b}" height="${h}" fill="${CORES.esquerda}" stroke="#0f172a" stroke-width="2"/>
        <text x="${pad + b / 2}" y="${yTopRect + h / 2}" dominant-baseline="middle" text-anchor="middle" font-size="10" font-weight="bold" fill="#0f172a">Esq</text>

        <rect x="${x1}" y="${yTopRect}" width="${b}" height="${h}" fill="${CORES.frente}" stroke="#0f172a" stroke-width="2"/>
        <text x="${xMid}" y="${yTopRect + h / 2}" dominant-baseline="middle" text-anchor="middle" font-size="11" font-weight="bold" fill="#fff">Frente</text>

        <rect x="${x2}" y="${yTopRect}" width="${b}" height="${h}" fill="${CORES.direita}" stroke="#0f172a" stroke-width="2"/>
        <text x="${x2 + b / 2}" y="${yTopRect + h / 2}" dominant-baseline="middle" text-anchor="middle" font-size="10" font-weight="bold" fill="#0f172a">Dir</text>

        <polygon points="${x1},${yBotRect} ${x2},${yBotRect} ${xMid},${yBotRect + hTri}" fill="${CORES.baseInferior}" stroke="#0f172a" stroke-width="2"/>
        <text x="${xMid}" y="${yBotRect + hTri * 0.4}" dominant-baseline="middle" text-anchor="middle" font-size="10" font-weight="bold" fill="#fff">Base</text>

      </svg>`;
  }
}

function atualizarTudo() {
  atualizar3D();
  atualizarPlanificacao();

  const props = DADOS_SOLIDOS[solidoAtual].calcular(valoresAtuais);

  document.getElementById('lista-propriedades').innerHTML =
    Object.entries(props)
      .map(([k, v]) => `<li><strong>${k}</strong><span>${v}</span></li>`)
      .join('');
}

function renderizarControles() {
  const dados = DADOS_SOLIDOS[solidoAtual];

  document.getElementById('titulo-solido').textContent = dados.nome;
  document.getElementById('descricao-solido').textContent = dados.descricao;

  valoresAtuais = {};

  const box = document.getElementById('controles-dimensoes');
  box.innerHTML = '';

  dados.parametros.forEach(p => {
    valoresAtuais[p.id] = p.valor;

    box.innerHTML += `
      <div class="controle-item">
        <div class="controle-label">
          <span>${p.nome}</span>
          <span id="val-${p.id}">${p.valor} ${p.unidade}</span>
        </div>

        <input
          type="range"
          id="in-${p.id}"
          min="${p.min}"
          max="${p.max}"
          step="${p.passo}"
          value="${p.valor}"
        >
      </div>`;
  });

  dados.parametros.forEach(p => {
    document.getElementById(`in-${p.id}`).addEventListener('input', (e) => {
      valoresAtuais[p.id] = parseFloat(e.target.value);

      document.getElementById(`val-${p.id}`).textContent =
        `${e.target.value} ${p.unidade}`;

      atualizarTudo();
    });
  });

  atualizarTudo();
}

document.querySelectorAll('.btn-solido').forEach(btn => {
  btn.addEventListener('click', (e) => {

    document.querySelectorAll('.btn-solido').forEach(b => {
      b.classList.remove('ativo');
    });

    e.target.classList.add('ativo');

    solidoAtual = e.target.dataset.solido;

    renderizarControles();
  });
});

window.addEventListener('resize', () => {
  camera.aspect = container3D.clientWidth / container3D.clientHeight;
  camera.updateProjectionMatrix();

  renderer.setSize(
    container3D.clientWidth,
    container3D.clientHeight
  );
});

function animar() {
  requestAnimationFrame(animar);

  controls.update();
  renderer.render(scene, camera);
}

renderizarControles();
animar();
