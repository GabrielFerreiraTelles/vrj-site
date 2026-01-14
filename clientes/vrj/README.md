# VRJ Energia Solar - Site Institucional

Site institucional da VRJ Energia Solar, empresa especializada em soluções de energia solar fotovoltaica. O site apresenta informações sobre a empresa, produtos e serviços, além de oferecer um simulador de economia de energia solar.

## 📋 Sobre o Projeto

Este é um site institucional desenvolvido com tecnologias web modernas, apresentando uma interface responsiva e intuitiva para apresentar os serviços de energia solar da VRJ Energia Solar. O site permite que os visitantes conheçam os produtos, vejam depoimentos de clientes e utilizem uma calculadora para simular a economia com energia solar.

## 🚀 Funcionalidades

### Principais Seções

- **Hero Section**: Apresentação principal com call-to-action destacado
- **Sobre Nós**: Informações sobre a empresa, experiência e diferenciais
- **Produtos/Serviços**: Apresentação dos serviços para:
  - Residências
  - Empresas
  - Propriedades Rurais
- **Depoimentos**: Carrossel com depoimentos de clientes satisfeitos
- **Simulador de Energia Solar**: Calculadora interativa para dimensionar sistema e calcular economia
- **Contato**: Informações de contato e integração com WhatsApp

### Funcionalidades Interativas

- ✅ Menu de navegação responsivo (mobile e desktop)
- ✅ Navegação suave entre seções
- ✅ Simulador de energia solar com cálculos detalhados
- ✅ Carrosséis de depoimentos e equipe
- ✅ Integração com WhatsApp (modal de seleção de contato)
- ✅ Botões flutuantes de redes sociais
- ✅ Design totalmente responsivo

## 🛠️ Tecnologias Utilizadas

- **HTML5**: Estrutura semântica do site
- **CSS3**: Estilização com variáveis CSS, Grid, Flexbox e animações
- **JavaScript (Vanilla)**: Funcionalidades interativas e cálculos
- **Font Awesome 6.4.0**: Ícones utilizados no site

## 📁 Estrutura de Arquivos

```
vrj/
│
├── index.html          # Página principal
├── script.js           # JavaScript com todas as funcionalidades
├── style.css           # Estilos CSS
├── README.md           # Este arquivo
│
└── assets/             # Pasta de recursos
    ├── logo.png        # Logo da empresa
    ├── casa.jpg        # Imagens dos serviços
    ├── poreto.jpg      # Imagem de fundo
    ├── usina.jpg       # Imagem do hero
    ├── seta.png        # Ícone de seta
    └── vrjfooter.png   # Logo para footer
```

## 💻 Como Usar

### Instalação Local

1. Clone ou baixe o repositório
2. Abra o arquivo `index.html` em um navegador web moderno
3. Não é necessário servidor local, o site funciona diretamente no navegador

### Hospedagem

O site pode ser hospedado em qualquer serviço de hospedagem estática:
- GitHub Pages
- Netlify
- Vercel
- Servidor web tradicional (Apache, Nginx, etc.)

Basta fazer o upload dos arquivos para o servidor.

## 🧮 Simulador de Energia Solar

O simulador permite calcular:

- **Consumo mensal estimado** (kWh)
- **Quantidade de placas necessárias**
- **Potência do sistema recomendado** (kWp)
- **Investimento total estimado**
- **Economia mensal e anual**
- **Tempo de payback** (retorno do investimento)
- **Economia total em 25 anos**

### Parâmetros do Cálculo

Os cálculos utilizam as seguintes configurações (editáveis em `script.js`):

```javascript
const config_sistema = {
    potencia_placa: 610,              // Wp por placa
    irradiacao_media: 5.42,           // HSP (Horas de Sol Pleno) por dia
    perdas_desempenho: 0.22,          // 22% de perdas totais
    custo_por_kWp: 5500,              // Custo médio por kWp instalado
    tarifa: 0.80                      // R$/kWh - tarifa média
};
```

## 📱 Responsividade

O site é totalmente responsivo e otimizado para:

- 📱 **Mobile** (até 768px)
- 📱 **Tablet** (769px - 1024px)
- 💻 **Desktop** (1024px+)
- 🖥️ **Desktop Grande** (1600px+)

### Recursos Responsivos

- Menu hamburguer no mobile
- Layout adaptativo em grid
- Imagens e textos otimizados para cada dispositivo
- Touch-friendly em dispositivos móveis

## 🎨 Personalização

### Cores

As cores principais podem ser alteradas nas variáveis CSS em `style.css`:

```css
:root {
    --primary: #FF6B35;      /* Laranja principal */
    --secondary: #004E89;    /* Azul principal */
    --accent: #1A659E;       /* Azul secundário */
    --dark: #1C2833;         /* Texto escuro */
    --light: #F8F9FA;        /* Fundo claro */
}
```

### Conteúdo

- **Informações da empresa**: Editar em `index.html`
- **Depoimentos**: Modificar na seção de depoimentos
- **Contatos**: Atualizar números de WhatsApp e email no footer

## 📞 Informações de Contato

- **WhatsApp**: (16) 99139-2282 (Rubens) | (16) 99390-5658 (Eduardo)
- **Email**: vrjenergiasolar@gmail.com
- **Facebook**: [VRJ Energia Solar](https://www.facebook.com/share/17PUvpkVav/)
- **Instagram**: [@vrj_solar](https://www.instagram.com/vrj_solar/)

## 🔧 Manutenção

### Atualizar Informações

1. **Números de telefone/WhatsApp**: Editar em `index.html` e `script.js`
2. **Email**: Atualizar no footer em `index.html`
3. **Redes sociais**: Modificar links no footer
4. **Parâmetros do simulador**: Ajustar em `script.js` na seção `config_sistema`

### Adicionar Novos Depoimentos

Editar a seção de depoimentos em `index.html` e atualizar o JavaScript correspondente em `script.js`.

## 📄 Licença

Este projeto é proprietário da VRJ Energia Solar. Todos os direitos reservados.

## 👨‍💻 Desenvolvimento

Site desenvolvido para apresentar os serviços da VRJ Energia Solar de forma profissional e acessível, proporcionando uma experiência agradável aos visitantes e facilitando o contato com a empresa.

---

**VRJ Energia Solar** - Transforme sua conta de luz em investimento! 🌞
