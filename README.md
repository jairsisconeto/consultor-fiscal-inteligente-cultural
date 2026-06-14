# 🏛️ Consultor Fiscal Inteligente - Cultura PA

![Status](https://img.shields.io/badge/Status-Concluído-success)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)

Um motor de regras tributárias e diagnóstico rápido desenvolvido especificamente para proteger e auxiliar microempreendedores do setor cultural, artesanal e da economia criativa no Estado do Pará.

🔗 **Acesse o sistema online:** [Consultor Fiscal Inteligente - Live Demo](https://jairsisconeto.github.io/consultor-fiscal-inteligente-cultural/)

---

## 🎯 Objetivo do Projeto

O sistema tem como propósito traduzir a complexidade do Regulamento do ICMS do Pará (RICMS-PA) e das leis federais (PIS/COFINS) em uma interface limpa e acessível. Ao consultar produtos artísticos (como cerâmica marajoara, biojoias e quadros), o artesão ou produtor cultural descobre instantaneamente se o item possui isenção, redução de base ou retenção por Substituição Tributária (ST), evitando a bitributação e a perda de dinheiro na emissão de notas.

### 🎓 Contexto Acadêmico
Desenvolvido como requisito prático do **Projeto de Extensão I** do curso de **Engenharia de Software** da Faculdade Anhanguera, atendendo diretamente ao *Programa de Ação e Difusão Cultural*. O projeto une o rigor da engenharia de requisitos com o impacto social na comunidade artística regional.

---

## 🚀 Funcionalidades Principais

*   **🔍 Busca Inteligente:** Pesquisa instantânea de produtos culturais utilizando o NCM (Nomenclatura Comum do Mercosul) ou palavras-chave na descrição.
*   **⚖️ Motor de Regras Fiscais:** Cruzamento automático de dados para exibir regras estaduais (ICMS-PA) e federais (PIS/COFINS).
*   **🏷️ Sugestão de CST/CSOSN:** Indicação dos códigos fiscais corretos para parametrização no PDV do lojista (ex: CSOSN 400 para isenções, CSOSN 500 para ST).
*   **📖 Rastreabilidade Legal:** Exibição da fonte ou base legal (ex: Anexos de Isenção do RICMS/PA) validando a regra aplicada.
*   **🎨 Feedback Visual de Risco (UX):** Cards verdes para itens blindados contra bitributação (Isentos/ST) e banners de mitigação de risco instruindo a validação com um contador.

---

## 🛠️ Tecnologias e Arquitetura

O sistema foi arquitetado no modelo *Client-Side* (100% no navegador) para garantir respostas em tempo real, sem custos de servidor e com alta disponibilidade:

*   **HTML5 & CSS3:** Estruturação semântica e interface *Mobile First* responsiva (Flexbox/Grid).
*   **JavaScript (Vanilla ES6+):** Lógica de filtragem, renderização dinâmica do DOM e manipulação de eventos.
*   **JSON:** Base de dados estruturada localmente atuando como o "motor de conhecimento" tributário.
*   **GitHub Pages:** Deploy automatizado e hospedagem pública.

---

## ⚙️ Como executar o projeto localmente

Para testar a aplicação na sua máquina:

1. Clone este repositório:
```bash
   git clone [https://github.com/jairsisconeto/consultor-fiscal-inteligente-cultural.git](https://github.com/jairsisconeto/consultor-fiscal-inteligente-cultural.git)
