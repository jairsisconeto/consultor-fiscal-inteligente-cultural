// Motor de Regras Fiscais com Fundamentação Legal
const produtosFiscais = [
  {
    ncm: "6912.00.00",
    descricao: "Artesanato em Cerâmica Marajoara (Peça Decorativa)",
    icms_pa: {
      regra: "Isenção / Redução de Base (Artesanato Regional)",
      cst_csosn: "CSOSN 400 / CST 040",
      status: "safe"
    },
    pis_cofins: {
      regra: "Alíquota Zero / Isento",
      cst: "CST 06"
    },
    base_legal: "RICMS/PA - Anexo I (Isenções) e/ou Benefícios para Artesanato Regional homologados pela SEFA/PA."
  },
  {
    ncm: "9701.10.00",
    descricao: "Quadro - Pintura em Tela (Artista Local)",
    icms_pa: {
      regra: "Não Incidência / Isento (Obra de Arte Original)",
      cst_csosn: "CSOSN 400 / CST 040",
      status: "safe"
    },
    pis_cofins: {
      regra: "Isento",
      cst: "CST 08"
    },
    base_legal: "RICMS/PA - Artigos de Não Incidência (Obras de arte comercializadas diretamente pelo autor/artista)."
  },
  {
    ncm: "7117.90.00",
    descricao: "Biojoia / Colar de Sementes Regionais",
    icms_pa: {
      regra: "Substituição Tributária (Bijuterias e Similares)",
      cst_csosn: "CSOSN 500 / CST 060",
      status: "safe"
    },
    pis_cofins: {
      regra: "Tributação Normal",
      cst: "CST 01"
    },
    base_legal: "RICMS/PA - Anexo XIII (Substituição Tributária) / Convênio ICMS correspondente a Bijuterias."
  },
  {
    ncm: "8523.80.00",
    descricao: "CD / Vinil (Produção Musical Independente)",
    icms_pa: {
      regra: "Tributação Normal",
      cst_csosn: "CSOSN 101 / CST 000",
      status: "alert"
    },
    pis_cofins: {
      regra: "Tributação Normal",
      cst: "CST 01"
    },
    base_legal: "RICMS/PA - Sujeito à regra geral de tributação, salvo imunidade musical (PEC da Música) caso enquadrado nos requisitos federais."
  }
];

// Mapeamento da DOM
const searchInput = document.getElementById('searchInput');
const resultArea = document.getElementById('resultArea');

// Event Listener para busca em tempo real
searchInput.addEventListener('input', (e) => {
    const query = e.target.value.trim().toLowerCase();

    // Limpa a tela se o campo de busca estiver vazio
    if (!query) {
        resultArea.innerHTML = '';
        return;
    }

    // Filtra aplicando as propriedades de NCM ou Descrição
    const results = produtosFiscais.filter(produto => 
        produto.descricao.toLowerCase().includes(query) || 
        produto.ncm.replace(/\./g, '').includes(query.replace(/\./g, ''))
    );

    renderResults(results);
});

// Função responsável por renderizar a UI dos resultados
function renderResults(results) {
    resultArea.innerHTML = ''; // Limpa o estado anterior

    if (results.length === 0) {
        resultArea.innerHTML = '<p style="text-align: center; color: #6c757d; margin-top: 2rem;">Nenhum cenário fiscal encontrado para esta busca.</p>';
        return;
    }

    // Injeta os componentes de interface e a base legal dinamicamente
    results.forEach(produto => {
        const card = document.createElement('div');
        card.className = `card status-${produto.icms_pa.status}`;
        
        card.innerHTML = `
            <div class="card-header">
                <h2>${produto.descricao}</h2>
                <span class="ncm-badge">NCM ${produto.ncm}</span>
            </div>
            <div class="rule-group">
                <div class="rule-item">
                    <h3>📦 ICMS - Pará</h3>
                    <p><strong>Regra:</strong> ${produto.icms_pa.regra}</p>
                    <p><strong>CST/CSOSN:</strong> ${produto.icms_pa.cst_csosn}</p>
                </div>
                <div class="rule-item">
                    <h3>🏛️ PIS/COFINS (Federal)</h3>
                    <p><strong>Regra:</strong> ${produto.pis_cofins.regra}</p>
                    <p><strong>CST:</strong> ${produto.pis_cofins.cst}</p>
                </div>
                
                <!-- Base Legal -->
                <div class="legal-basis">
                    <strong>📖 Fonte / Base Legal:</strong> 
                    ${produto.base_legal}
                </div>
            </div>
        `;
        
        resultArea.appendChild(card);
    });
}
