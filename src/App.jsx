import { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  BarChart3,
  BriefcaseBusiness,
  Check,
  ChevronRight,
  Code2,
  Database,
  ExternalLink,
  GraduationCap,
  Layers3,
  Mail,
  Menu,
  Sparkles,
  X,
} from 'lucide-react';

const publicImage = (file) => `${import.meta.env.BASE_URL}images/${file}`;

const projects = [
  {
    title: 'Painel de Planilhas',
    eyebrow: 'PROJETO EM DESTAQUE',
    description:
      'Planilhas, extratos e faturas em PDF viram gráficos explicados, metas e relatórios prontos para compartilhar.',
    image: publicImage('project-1.webp'),
    alt: 'Página inicial do Painel de Planilhas',
    url: 'https://projeto-planilhas-df717.web.app/',
    repository: 'https://github.com/NKScsz/painel-de-planilhas',
    tags: ['Vite', 'JavaScript', 'TypeScript', 'Chart.js', 'SheetJS', 'Firebase', 'jsPDF', 'PptxGenJS'],
    features: [
      ['01', 'Importa e organiza', 'Excel, CSV, ODS, Google Sheets, OFX, PDF, XML de notas fiscais e fotos de tabelas.'],
      ['02', 'Analisa e explica', 'Limpa os dados, escolhe gráficos, acompanha metas e responde perguntas sem IA.'],
      ['03', 'Compartilha resultados', 'Gera PDF e PowerPoint editável; permite painel geral, modo TV e links de leitura.'],
    ],
    capabilities: [
      'Consultas SQL entre planilhas',
      'Colunas com fórmulas e histórico de versões',
      'Dados públicos de CNPJ e CEP',
      'Gráficos de linhas, barras, funil, rosca e mapa',
      'Metas e alertas de anomalia',
      'PWA com tema claro e escuro',
      'Testes Vitest e Playwright',
    ],
    screenshots: [
      { image: publicImage('project-2.webp'), title: 'Importação e limpeza', alt: 'Tabela de vendas com opção para arrumar os dados' },
      { image: publicImage('project-3.webp'), title: 'Resumo em português', alt: 'Resumo em frases e indicadores da planilha' },
      { image: publicImage('project-4.webp'), title: 'Gráficos explicados', alt: 'Gráfico de evolução com linha de tendência' },
      { image: publicImage('project-5.webp'), title: 'Relatórios', alt: 'Aba de relatórios com opção de criar um novo relatório' },
      { image: publicImage('project-6.webp'), title: 'Apresentações', alt: 'Montagem de slides com prévia' },
      { image: publicImage('project-7.webp'), title: 'Consulta SQL', alt: 'Tela de consulta SQL' },
    ],
  },
  {
    title: 'CRUD de Produtos',
    eyebrow: 'APLICAÇÃO WEB',
    description:
      'Cadastro e controle de estoque com interface React, API REST em FastAPI e persistência em SQLite.',
    image: publicImage('project-9.webp'),
    alt: 'Painel de produtos com indicadores de estoque e tabela',
    url: 'https://nkscsz.github.io/crud_produtos/',
    repository: 'https://github.com/NKScsz/crud_produtos',
    tags: ['React', 'JavaScript', 'FastAPI', 'Python', 'SQLite', 'pytest'],
    features: [
      ['01', 'Visão do estoque', 'Indicadores, busca por nome e filtro por categoria.'],
      ['02', 'Cadastro e edição', 'Crie, edite e remova produtos com validação dos dados.'],
      ['03', 'API documentada', 'API REST com paginação, filtros e erros em português.'],
    ],
    screenshots: [
      { image: publicImage('project-10.webp'), title: 'Cadastro de produtos', alt: 'Janela de cadastro de novo produto' },
    ],
    note: 'A demonstração do GitHub Pages guarda os dados neste navegador. A API FastAPI e o banco SQLite rodam localmente.',
  },
];

const dataLayers = {
  bronze: {
    label: 'Bronze',
    title: 'Dados originais',
    description: 'A planilha como chegou: variações de formato e linhas que precisam de atenção.',
    rows: [
      ['03/11/26', 'ana', 'R$ 120'],
      ['04/11/26', 'Bruno', 'R$ 80'],
      ['data', 'vendedor', 'valor'],
      ['2026-11-05', 'ANA', 'R$ 200'],
      ['06/11/26', 'Carla', 'R$ 150'],
    ],
  },
  silver: {
    label: 'Silver',
    title: 'Dados organizados',
    description: 'Datas e nomes padronizados, com linhas inválidas removidas.',
    rows: [
      ['03/11/26', 'Ana', 'R$ 120'],
      ['04/11/26', 'Bruno', 'R$ 80'],
      ['05/11/26', 'Ana', 'R$ 200'],
      ['06/11/26', 'Carla', 'R$ 150'],
    ],
  },
  gold: {
    label: 'Gold',
    title: 'Pronto para análise',
    description: 'Vendas agrupadas por pessoa, prontas para o dashboard.',
    rows: [
      ['1', 'Ana', 'R$ 320'],
      ['2', 'Carla', 'R$ 150'],
      ['3', 'Bruno', 'R$ 80'],
      ['Total', '3 vendedores', 'R$ 550'],
    ],
  },
};

const socialLinks = [
  { href: 'https://www.linkedin.com/in/nicolasferreira-dados/', label: 'LinkedIn', Icon: LinkedinMark },
  { href: 'https://github.com/NKScsz', label: 'GitHub', Icon: GithubMark },
];

function GithubMark({ size = 18, ...props }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}><path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.3-1.23-1.65-1.23-1.65-1.01-.7.08-.69.08-.69 1.12.08 1.71 1.15 1.71 1.15 1 1.7 2.62 1.2 3.26.91.1-.73.39-1.2.71-1.48-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.12-1.44 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.29-2.61 5.24-5.1 5.52.4.35.75 1.02.75 2.06v3.12c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" /></svg>;
}

function LinkedinMark({ size = 18, ...props }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}><path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.75H4.96V9.19h2.97v9.56ZM6.45 7.88a1.72 1.72 0 1 1 0-3.44 1.72 1.72 0 0 1 0 3.44Zm12.3 10.87h-2.97V14.1c0-1.1-.02-2.52-1.54-2.52-1.54 0-1.78 1.2-1.78 2.44v4.73H9.49V9.19h2.85v1.3h.04c.4-.75 1.37-1.54 2.82-1.54 3.01 0 3.56 1.98 3.56 4.55v5.25Z" /></svg>;
}

function SectionHeading({ eyebrow, title, description, centered = false }) {
  return (
    <div className={`section-heading${centered ? ' centered' : ''}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function ExternalLinkButton({ href, children, secondary = false }) {
  return (
    <a className={`button${secondary ? ' button-secondary' : ''}`} href={href} target="_blank" rel="noreferrer">
      {children}
      <ExternalLink size={16} aria-hidden="true" />
    </a>
  );
}

function DataPreview() {
  const [activeLayer, setActiveLayer] = useState('bronze');
  const layer = dataLayers[activeLayer];

  return (
    <div className="data-preview">
      <div className="preview-top">
        <div className="window-dots" aria-hidden="true"><i /><i /><i /></div>
        <span>pipeline_de_vendas.csv</span>
        <span className="live-label"><span /> LIVE DEMO</span>
      </div>
      <div className="layer-tabs" role="tablist" aria-label="Etapas do processamento dos dados">
        {Object.entries(dataLayers).map(([key, item]) => (
          <button
            key={key}
            className={`layer-tab ${key}${activeLayer === key ? ' selected' : ''}`}
            id={`tab-${key}`}
            type="button"
            role="tab"
            aria-selected={activeLayer === key}
            aria-controls="layer-panel"
            onClick={() => setActiveLayer(key)}
          >
            <span className="layer-dot" />
            {item.label}
          </button>
        ))}
      </div>
      <div className="preview-content" id="layer-panel" role="tabpanel" aria-labelledby={`tab-${activeLayer}`}>
        <div className="preview-caption">
          <div>
            <span className="preview-kicker">CAMADA {layer.label.toUpperCase()}</span>
            <h3>{layer.title}</h3>
          </div>
          <Layers3 size={19} aria-hidden="true" />
        </div>
        <p>{layer.description}</p>
        <div className="data-table" role="table" aria-label={`Exemplo de dados na camada ${layer.label}`}>
          <div className="table-row table-head" role="row">
            <span role="columnheader">Data / posição</span><span role="columnheader">Vendedor</span><span role="columnheader">Valor</span>
          </div>
          {layer.rows.map((row, index) => (
            <div className={`table-row${activeLayer === 'bronze' && index === 2 ? ' invalid-row' : ''}`} role="row" key={`${row[0]}-${index}`}>
              {row.map((value, cellIndex) => <span role="cell" key={cellIndex}>{value}</span>)}
            </div>
          ))}
        </div>
        <div className="preview-foot"><Check size={14} /> Exemplo ilustrativo, com dados fictícios</div>
      </div>
    </div>
  );
}

function ProjectCard({ project, index }) {
  return (
    <article className={`project-card project-card-${index + 1}`}>
      <div className="project-copy">
        <span className="eyebrow">{project.eyebrow}</span>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="tag-list">{project.tags.map(tag => <span className="tag" key={tag}>{tag}</span>)}</div>
        <div className="project-links">
          <ExternalLinkButton href={project.url}>Ver demonstração</ExternalLinkButton>
          <a className="text-link" href={project.repository} target="_blank" rel="noreferrer">
            <GithubMark size={17} /> Código-fonte <ArrowRight size={15} />
          </a>
        </div>
      </div>
      <a className="project-image-link" href={project.url} target="_blank" rel="noreferrer" aria-label={`Abrir demonstração de ${project.title}`}>
        <img className="project-cover" src={project.image} alt={project.alt} loading="lazy" />
        <span className="image-open"><ExternalLink size={17} /></span>
      </a>
      <div className="project-details">
        {project.features.map(([number, title, description]) => (
          <div className="project-detail" key={number}>
            <span>{number}</span>
            <div><h4>{title}</h4><p>{description}</p></div>
          </div>
        ))}
      </div>
      {project.capabilities && (
        <div className="project-capabilities">
          <span className="eyebrow">OUTROS RECURSOS</span>
          <div className="tag-list">{project.capabilities.map(capability => <span className="tag" key={capability}>{capability}</span>)}</div>
        </div>
      )}
      {project.note && <p className="project-note">{project.note}</p>}
      <div className="project-gallery">
        {project.screenshots.map(screen => (
          <figure key={screen.image}>
            <img src={screen.image} alt={screen.alt} loading="lazy" />
            <figcaption>{screen.title}</figcaption>
          </figure>
        ))}
      </div>
      {index === 0 && (
        <div className="mobile-preview">
          <div><span className="eyebrow">FEITO PARA QUALQUER TELA</span><h4>Seu painel, onde você estiver.</h4><p>Também pode ser instalado como aplicativo no celular ou computador.</p></div>
          <img src={publicImage('project-8.webp')} alt="Painel de Planilhas aberto em um celular" loading="lazy" />
        </div>
      )}
    </article>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('inicio');

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) setActiveSection(entry.target.id);
      });
    }, { rootMargin: '-25% 0px -65%', threshold: 0 });

    document.querySelectorAll('main section[id], header[id]').forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <header className="site-header">
        <nav className="nav-shell" aria-label="Navegação principal">
          <a className="brand" href="#inicio" onClick={closeMenu}><span>NF</span> Nicolas Ferreira</a>
          <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
          <div className={`nav-links${menuOpen ? ' open' : ''}`}>
            {[['sobre', 'Sobre'], ['projetos', 'Projetos'], ['tecnologias', 'Tecnologias'], ['contato', 'Contato']].map(([id, label]) => (
              <a className={activeSection === id ? 'active' : ''} href={`#${id}`} onClick={closeMenu} key={id}>{label}</a>
            ))}
            <a className="nav-social" href="https://www.linkedin.com/in/nicolasferreira-dados/" target="_blank" rel="noreferrer" aria-label="LinkedIn de Nicolas">
              <LinkedinMark size={18} />
            </a>
          </div>
        </nav>
      </header>
      <main id="conteudo">
        <section className="hero section-shell" id="inicio">
          <div className="hero-copy">
            <div className="hero-person">
              <img src={publicImage('profile-avatar.jpg')} alt="Foto de perfil de Nicolas Souza Ferreira, do GitHub" />
              <div><p className="hero-intro">Nicolas Souza Ferreira</p><span>Analista de Dados · Stefanini Brasil</span></div>
            </div>
            <h1>Transformo dados em <span>decisões.</span></h1>
            <p className="hero-description">Em Brasília, trabalho com engenharia e análise de dados no Azure: pipelines ETL/ELT, Databricks, Data Factory e Spark, com modelagem Lakehouse e entrega analítica no Power BI.</p>
            <div className="hero-actions">
              <a className="button" href="#projetos">Conheça meus projetos <ArrowRight size={17} /></a>
              <a className="hero-contact-link" href="#contato"><Mail size={17} /> Vamos conversar</a>
            </div>
            <div className="hero-tools">
              <span>NO DIA A DIA</span><b>Azure</b><i /> <b>Databricks</b><i /> <b>Python</b><i /> <b>SQL</b><i /> <b>Power BI</b>
            </div>
          </div>
          <DataPreview />
          <a href="#sobre" className="scroll-hint" aria-label="Descer para saber mais"><ArrowDown size={17} /></a>
        </section>

        <section className="about section-shell" id="sobre">
          <SectionHeading eyebrow="UM POUCO SOBRE MIM" title={<>Dados, tecnologia e <span>curiosidade.</span></>} description="Gosto de entender problemas a fundo e construir soluções que deixam os dados mais úteis para as pessoas." />
          <div className="about-grid">
            <article className="about-card about-main">
              <span className="about-icon"><BriefcaseBusiness size={20} /></span>
              <h3>Experiência que gera valor</h3>
              <p>Sou analista de dados na Stefanini Brasil, trabalhando com engenharia e análise de dados no ecossistema Azure. Desenvolvo pipelines ETL/ELT com Databricks e Data Factory, processamento distribuído em Spark e arquitetura Lakehouse para consumo no Power BI.</p>
            </article>
            <article className="about-card">
              <span className="about-icon"><GraduationCap size={20} /></span>
              <h3>Formação contínua</h3>
              <p>Ciência de Dados pela Faculdade Senac DF; Databricks Fundamentals Accreditation pela Databricks Academy; SQL, Oracle PL/SQL e Data Science pela Alura.</p>
            </article>
            <article className="about-card">
              <span className="about-icon"><Sparkles size={20} /></span>
              <h3>Além do código</h3>
              <p>Morei seis meses em Columbia, Carolina do Sul (EUA). Tenho inglês avançado e certificação de proficiência da University of Cambridge.</p>
            </article>
          </div>
        </section>

        <section className="projects section-shell" id="projetos">
          <SectionHeading eyebrow="TRABALHOS SELECIONADOS" title={<>Projetos que saíram <span>do papel.</span></>} description="Um pouco do que venho aprendendo e construindo com tecnologia." />
          <div className="projects-list">{projects.map((project, index) => <ProjectCard project={project} index={index} key={project.title} />)}</div>
        </section>

        <section className="technology section-shell" id="tecnologias">
          <SectionHeading eyebrow="CAIXA DE FERRAMENTAS" title={<>Tecnologias que uso <span>para construir.</span></>} description="Da ingestão e transformação à visualização: ferramentas que fazem parte do meu trabalho." centered />
          <div className="technology-grid">
            {[
              { icon: Database, title: 'Dados & Cloud', tools: ['Azure', 'Azure Databricks', 'Data Factory', 'Apache Spark', 'Lakehouse'] },
              { icon: Code2, title: 'Linguagens & dados', tools: ['Python', 'SQL', 'Oracle PL/SQL', 'JavaScript', 'TypeScript'] },
              { icon: BarChart3, title: 'Análise & BI', tools: ['Power BI', 'ETL / ELT', 'Modelagem de dados', 'Chart.js', 'SheetJS'] },
              { icon: Layers3, title: 'Aplicações & qualidade', tools: ['React', 'FastAPI', 'SQLite', 'Firebase', 'Vitest', 'Playwright'] },
            ].map(({ icon: Icon, title, tools }) => (
              <article className="technology-card" key={title}>
                <span className="about-icon"><Icon size={20} /></span>
                <h3>{title}</h3>
                <div className="tag-list">{tools.map(tool => <span className="tag" key={tool}>{tool}</span>)}</div>
              </article>
            ))}
          </div>
        </section>

        <section className="contact section-shell" id="contato">
          <div className="contact-card">
            <span className="eyebrow">VAMOS CONVERSAR?</span>
            <h2>Tem uma ideia ou oportunidade?</h2>
            <p>Estou sempre aberto a trocar experiências, conversar sobre dados e conhecer novos desafios.</p>
            <a className="button" href="https://www.linkedin.com/in/nicolasferreira-dados/" target="_blank" rel="noreferrer">Entre em contato <ArrowRight size={17} /></a>
            <div className="social-links">
              {socialLinks.map(({ href, label, Icon }) => <a href={href} target="_blank" rel="noreferrer" key={label}><Icon size={17} /> {label} <ChevronRight size={15} /></a>)}
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer"><a className="brand" href="#inicio"><span>NF</span> Nicolas Ferreira</a><p>Feito com React, JavaScript e muito café.</p><span>© {new Date().getFullYear()} Nicolas Ferreira</span></footer>
    </>
  );
}

export default App;
