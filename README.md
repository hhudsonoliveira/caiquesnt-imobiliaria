# Site Imobiliária Salvador/BA

Site moderno, responsivo e otimizado para SEO desenvolvido para uma imobiliária especializada em imóveis na planta, prontos para morar e alto padrão em Salvador - Bahia.

## 📋 Descrição

Site institucional completo tipo One Page (página única) para uma imobiliária localizada em São Cristóvão, Salvador/BA. O site apresenta os serviços, diferenciais, regiões de atuação, depoimentos de clientes e formulário de contato integrado com WhatsApp.

## 🚀 Tecnologias

- **HTML5** - Estrutura semântica e acessível
- **CSS3** - Design responsivo com Flexbox e Grid
- **JavaScript Vanilla (ES6+)** - Interatividade e validações
- **Google Fonts** - Tipografia moderna (Poppins + Open Sans)
- **Font Awesome 6.5.1** - Ícones profissionais

## 📦 Estrutura de Arquivos

```
projeto-site-imobiliaria/
├── index.html              # Página principal
├── css/
│   └── style.css          # Estilos completos
├── js/
│   └── script.js          # Funcionalidades JavaScript
├── images/                # Pasta para imagens (usando Unsplash)
└── README.md              # Documentação do projeto
```

## 🎨 Paleta de Cores

```css
--primary-color: #1E3A5F      /* Azul Marinho - Principal */
--secondary-color: #2ECC71     /* Verde - WhatsApp/CTAs */
--accent-color: #F39C12        /* Dourado - Destaques */
--dark-color: #2C3E50          /* Cinza Escuro - Textos */
--light-color: #F8F9FA         /* Cinza Claro - Backgrounds */
--white: #FFFFFF               /* Branco */
--text-primary: #333333        /* Texto principal */
--text-secondary: #666666      /* Texto secundário */
```

## 📐 Tipografia

- **Headings (Títulos):** Poppins (400, 600, 700)
- **Body (Textos):** Open Sans (400, 600)

## 💻 Como Usar

### Instalação Local

1. Clone ou baixe este repositório:
```bash
git clone [url-do-repositorio]
```

2. Navegue até a pasta do projeto:
```bash
cd projeto-site-imobiliaria
```

3. Abra o arquivo `index.html` no navegador:
   - **Windows:** Clique duas vezes no arquivo
   - **MacOS:** `open index.html`
   - **Linux:** `xdg-open index.html`

Ou use um servidor local como Live Server (VS Code) para melhor experiência.

### Personalização

#### Alterar Informações de Contato

Edite o arquivo `index.html` e procure por:

- **WhatsApp:** Substitua `5571983040695` pelo seu número
- **Instagram:** Substitua `@caique.snts` pelo seu @
- **Endereço:** Altere "São Cristóvão, Salvador - BA"

#### Alterar Cores

Edite o arquivo `css/style.css` e modifique as variáveis CSS no início:

```css
:root {
    --primary-color: #SuaCor;
    --secondary-color: #SuaCor;
    /* ... */
}
```

#### Adicionar Imagens Próprias

1. Coloque suas imagens na pasta `images/`
2. No `index.html`, substitua as URLs do Unsplash pelas suas imagens:

```html
<!-- Antes -->
<img src="https://images.unsplash.com/..." alt="...">

<!-- Depois -->
<img src="images/sua-imagem.jpg" alt="...">
```

## 📱 Responsividade

O site é 100% responsivo e otimizado para:

### Mobile
- **320px+** - Smartphones pequenos
- **375px+** - iPhones padrão
- **414px+** - Smartphones grandes

### Tablet
- **768px+** - iPads e tablets
- **1024px+** - iPads landscape

### Desktop
- **1024px+** - Laptops
- **1440px+** - Desktops grandes
- **1920px+** - Telas Full HD

## ✅ Features

### Funcionalidades Implementadas

- [x] Design responsivo mobile-first
- [x] Menu de navegação fixo ao rolar
- [x] Menu hamburger animado (mobile)
- [x] Botão WhatsApp flutuante com animação pulse
- [x] Botão "Voltar ao Topo"
- [x] Smooth scroll entre seções
- [x] Animações on scroll (Intersection Observer)
- [x] Formulário de contato com validação em tempo real
- [x] Integração com WhatsApp
- [x] SEO completo (meta tags, Schema.org)
- [x] Open Graph para redes sociais
- [x] Acessibilidade (WCAG AA)
- [x] Google Maps integrado
- [x] Lazy loading de imagens
- [x] Performance otimizada

### Seções do Site

1. **Header + Hero** - Apresentação principal com CTAs
2. **Serviços** - 4 cards interativos (Na Planta, Pronto, Alto Padrão, Aluguel)
3. **Diferenciais** - 4 motivos para escolher a imobiliária
4. **Regiões** - Áreas de atuação em Salvador
5. **Sobre Nós** - História e valores da empresa
6. **Depoimentos** - 3 avaliações de clientes
7. **Contato** - Formulário + informações + mapa
8. **Footer** - Links, categorias e redes sociais

## 🎯 SEO e Performance

### Meta Tags Implementadas

- Title otimizado para busca local
- Meta description com palavras-chave
- Open Graph (Facebook/LinkedIn)
- Twitter Cards
- Canonical URL
- Schema.org LocalBusiness markup
- Robots meta tag

### Performance

- **HTML semântico** - Melhor indexação
- **CSS otimizado** - Variáveis e organização modular
- **JavaScript vanilla** - Sem dependências pesadas
- **Lazy loading** - Carregamento sob demanda
- **Intersection Observer** - Animações performáticas
- **Imagens otimizadas** - Uso de CDN (Unsplash)

### Palavras-chave Alvo

- imóveis salvador
- imobiliária salvador
- apartamentos salvador
- casas para alugar salvador
- imóveis são cristóvão
- imóveis na planta salvador
- alto padrão salvador

## 📞 Contato

### Informações da Imobiliária

- **Localização:** São Cristóvão, Salvador - BA
- **WhatsApp:** (71) 98304-0695
- **Instagram:** [@caique.snts](https://www.instagram.com/caique.snts)

## 🔧 Validação e Compatibilidade

### Navegadores Suportados

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ✅ Opera 76+
- ✅ Chrome Mobile
- ✅ Safari iOS

### Validação

- **HTML:** Validado pelo W3C Validator
- **CSS:** Compatível com CSS3
- **JavaScript:** ES6+ com fallbacks

## 🚀 Deploy

### Hospedagem Recomendada

O site pode ser hospedado em qualquer servidor web. Recomendações:

#### Opções Gratuitas
- **GitHub Pages** - Ideal para sites estáticos
- **Netlify** - Deploy automático e HTTPS
- **Vercel** - Performance otimizada
- **Firebase Hosting** - Google Cloud

#### Opções Pagas
- **HostGator** - Hospedagem nacional
- **Locaweb** - Suporte em português
- **Hostinger** - Ótimo custo-benefício

### Passo a Passo (GitHub Pages)

1. Crie uma conta no [GitHub](https://github.com)
2. Crie um novo repositório
3. Faça upload dos arquivos
4. Vá em Settings > Pages
5. Selecione a branch `main` e pasta `root`
6. Salve e aguarde o deploy
7. Seu site estará em `https://seu-usuario.github.io/nome-repo`

## 📝 Licença

© 2025 Caique Santos Imóveis. Todos os direitos reservados.

Este projeto foi desenvolvido para uso comercial da imobiliária. O código pode ser modificado e personalizado conforme necessário.

## 🤝 Suporte

Para dúvidas, sugestões ou problemas:

1. Entre em contato pelo WhatsApp: (71) 98304-0695
2. Envie mensagem no Instagram: [@caique.snts](https://www.instagram.com/caique.snts)

## 📚 Recursos Adicionais

### Imagens

As imagens usadas no site são do [Unsplash](https://unsplash.com), um banco de imagens gratuito e de alta qualidade. Você pode substituir pelas suas próprias imagens profissionais.

### Ícones

Os ícones são do [Font Awesome](https://fontawesome.com), biblioteca gratuita com milhares de ícones. Você pode trocar os ícones consultando a documentação.

### Google Maps

Para atualizar o mapa do Google Maps:

1. Acesse [Google Maps](https://www.google.com/maps)
2. Busque seu endereço exato
3. Clique em "Compartilhar" > "Incorporar um mapa"
4. Copie o código iframe
5. Substitua no arquivo `index.html` na seção de contato

## 🔄 Atualizações Futuras (Opcional)

Sugestões de melhorias que podem ser implementadas:

- [ ] Sistema de gestão de imóveis (CMS)
- [ ] Galeria de fotos dos imóveis
- [ ] Filtro de busca avançada
- [ ] Calculadora de financiamento
- [ ] Blog com dicas sobre imóveis
- [ ] Integração com API de imobiliárias
- [ ] Tour virtual 360°
- [ ] Chatbot automatizado
- [ ] Painel administrativo
- [ ] Sistema de favoritos

## 🎓 Créditos

**Desenvolvido com:** HTML5, CSS3 e JavaScript
**Imagens:** [Unsplash](https://unsplash.com)
**Ícones:** [Font Awesome](https://fontawesome.com)
**Fontes:** [Google Fonts](https://fonts.google.com)
**Localização:** Salvador - Bahia, Brasil

---

**Desenvolvido em Salvador com ❤️**

Para visualizar o site, abra o arquivo `index.html` no seu navegador!
