import Link from 'next/link';

export const metadata = {
  title: 'Política de Privacidade',
  description:
    'Política de Privacidade da Rixxer: como tratamos dados das contas de redes sociais autorizadas por clientes e de visitantes do site, conforme a LGPD.',
  alternates: { canonical: '/privacidade' },
};

const EMAIL = 'hebert@rixxer.com.br';

function Secao({ n, titulo, children }) {
  return (
    <section className="mb-12">
      <h2 className="text-xl md:text-2xl font-black uppercase tracking-tight text-white mb-4 flex gap-3">
        <span className="text-[#3AACB8]">{String(n).padStart(2, '0')}</span>
        <span>{titulo}</span>
      </h2>
      <div className="space-y-4 text-white/65 text-base font-light leading-relaxed">{children}</div>
    </section>
  );
}

function Lista({ itens }) {
  return (
    <ul className="space-y-2 pl-1">
      {itens.map((i, k) => (
        <li key={k} className="flex gap-3">
          <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-[#6B2D8B] shrink-0" />
          <span>{i}</span>
        </li>
      ))}
    </ul>
  );
}

function Sub({ children }) {
  return <h3 className="text-white font-bold text-sm uppercase tracking-widest pt-2">{children}</h3>;
}

const mail = (
  <a href={`mailto:${EMAIL}`} className="text-[#3AACB8] hover:underline">{EMAIL}</a>
);

export default function PrivacidadePage() {
  return (
    <div className="bg-[#0D0D14] text-white">
      <section className="relative pt-36 pb-12 overflow-hidden">
        <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] bg-[#6B2D8B]/15 rounded-full blur-[100px] pointer-events-none" />
        <div className="relative z-10 max-w-3xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-6">
            <span className="w-8 h-0.5 bg-[#3AACB8]" />
            <span className="text-[#3AACB8] text-xs font-bold uppercase tracking-[0.3em]">Privacidade</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-black uppercase tracking-tighter leading-none mb-6">
            Política de<br />
            <span className="text-[#B57BD6]">Privacidade.</span>
          </h1>
          <p className="text-white/50 text-sm font-medium uppercase tracking-widest">
            Última atualização: 07/12/2026
          </p>
        </div>
      </section>

      <article className="relative max-w-3xl mx-auto px-6 pb-24">
        <Secao n={1} titulo="Quem somos">
          <p>
            A Rixxer (&ldquo;nós&rdquo;) é uma agência que presta serviços de gestão de redes sociais, desenvolvimento de sites e sistemas, e materiais impressos. Site:{' '}
            <a href="https://rixxer.com.br" className="text-[#3AACB8] hover:underline">https://rixxer.com.br</a>.
          </p>
          <p>
            Responsável pelo tratamento dos dados: Rixxer, CNPJ 55.498.535/0001-26. Contato para assuntos de privacidade: {mail}.
          </p>
        </Secao>

        <Secao n={2} titulo="A quem esta política se aplica">
          <p>
            Esta política explica como tratamos informações das contas de redes sociais dos nossos clientes, quando eles nos autorizam a acessá-las, e de visitantes do nosso site.
          </p>
        </Secao>

        <Secao n={3} titulo="Sistema interno e acesso às contas dos clientes">
          <p>
            Usamos um sistema interno de gestão (&ldquo;Rixxer Hub&rdquo;) para acompanhar o desempenho das contas que administramos. Para isso, e somente depois de o cliente nos autorizar, o sistema se conecta às APIs oficiais de plataformas como Meta (Instagram e Facebook), Pinterest e Google/YouTube.
          </p>
          <Sub>Que dados acessamos</Sub>
          <p>Apenas métricas agregadas de desempenho da conta autorizada, como:</p>
          <Lista itens={['número de seguidores;', 'alcance e impressões (visualizações);', 'interações e engajamentos;', 'cliques e visitas ao perfil;', 'no YouTube: inscritos, visualizações, interações e espectadores únicos do canal (via YouTube Analytics API e YouTube Data API, com acesso somente leitura).']} />
          <Sub>O que não fazemos</Sub>
          <Lista itens={[
            'Não publicamos, editamos nem apagamos conteúdo nas contas por meio dessa conexão. O acesso é de somente leitura.',
            'Não lemos mensagens privadas, senhas, dados de pagamento nem dados pessoais de seguidores.',
            'Não vendemos, alugamos nem compartilhamos esses dados com terceiros para fins de publicidade.',
          ]} />
        </Secao>

        <Secao n={4} titulo="Para que usamos os dados">
          <Lista itens={[
            'Preparar relatórios de desempenho (semanais e mensais) para o próprio cliente.',
            'Acompanhar resultados e planejar o conteúdo dos meses seguintes.',
          ]} />
          <p>Os dados de uma conta são usados apenas para o cliente dono dessa conta.</p>
        </Secao>

        <Secao n={5} titulo="Como armazenamos e protegemos">
          <Lista itens={[
            'Os números ficam guardados em banco de dados com controle de acesso por organização e por usuário.',
            'As chaves de acesso (tokens) são guardadas apenas no servidor, nunca no navegador nem em documentos.',
            'Apenas pessoas autorizadas da nossa equipe acessam essas informações.',
            'O acesso aos sistemas exige login individual.',
          ]} />
        </Secao>

        <Secao n={6} titulo="Por quanto tempo guardamos">
          <p>
            Mantemos as métricas enquanto durar o contrato com o cliente, para formar o histórico dos relatórios. Ao fim do contrato ou a pedido do cliente, os dados e as chaves de acesso da conta são apagados em até 30 dias, ressalvadas obrigações legais.
          </p>
        </Secao>

        <Secao n={7} titulo="Como o cliente pode revogar o acesso">
          <p>O cliente pode retirar a autorização a qualquer momento, diretamente na plataforma:</p>
          <Lista itens={[
            'Instagram/Facebook: nas configurações da conta ou da Página, em aplicativos e sites conectados / acesso de parceiros do Business Manager.',
            'Pinterest: em Configurações → Contas → Aplicativos autorizados.',
            <>Google/YouTube: em <a href="https://myaccount.google.com/permissions" target="_blank" rel="noopener noreferrer" className="text-[#3AACB8] hover:underline">myaccount.google.com/permissions</a>, removendo o acesso do app &ldquo;Rixxer Hub&rdquo;.</>,
          ]} />
          <p>
            Também pode pedir a revogação e a exclusão pelo contato acima. Depois da revogação, deixamos de acessar a conta.
          </p>
        </Secao>

        <Secao n={8} titulo="Direitos do titular (LGPD)">
          <p>
            Conforme a Lei Geral de Proteção de Dados (Lei nº 13.709/2018), você pode solicitar: confirmação do tratamento, acesso, correção, anonimização ou exclusão dos dados, informação sobre compartilhamento e revogação do consentimento. Escreva para {mail}.
          </p>
          <Sub>Dados de usuário do Google</Sub>
          <p>
            O uso e a transferência, para qualquer outro app, das informações recebidas das APIs do Google seguem a{' '}
            <a href="https://developers.google.com/terms/api-services-user-data-policy" target="_blank" rel="noopener noreferrer" className="text-[#3AACB8] hover:underline">Política de Dados do Usuário dos Serviços de API do Google</a>
            , incluindo os requisitos de Uso Limitado. Usamos os dados do YouTube apenas para exibir e relatar o desempenho do canal ao próprio cliente, não os transferimos a terceiros, não os usamos para publicidade e nenhuma pessoa os lê, exceto para segurança, obrigação legal ou com consentimento.
          </p>
        </Secao>

        <Secao n={9} titulo="Compartilhamento">
          <p>
            Podemos compartilhar dados apenas com prestadores que fazem parte da operação do sistema (por exemplo, hospedagem e banco de dados), sob obrigação de confidencialidade e segurança, ou quando exigido por lei.
          </p>
        </Secao>

        <Secao n={10} titulo="Cookies do site">
          <p>O site pode usar cookies essenciais para funcionar. Não usamos esses dados para vender informações pessoais.</p>
        </Secao>

        <Secao n={11} titulo="Alterações">
          <p>Podemos atualizar esta política. A data da última atualização fica no topo.</p>
        </Secao>

        <Secao n={12} titulo="Contato">
          <p>
            Rixxer — {mail} —{' '}
            <a href="https://rixxer.com.br" className="text-[#3AACB8] hover:underline">https://rixxer.com.br</a>
          </p>
        </Secao>

        <Link href="/contato" className="inline-block text-sm font-bold uppercase tracking-widest text-[#3AACB8] hover:text-white transition-colors">
          ← Fale com a gente
        </Link>
      </article>
    </div>
  );
}
