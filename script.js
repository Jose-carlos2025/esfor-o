// Navegação entre secções
const navButtons = document.querySelectorAll(".nav-btn");
const sections = document.querySelectorAll(".section");

navButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = btn.dataset.section;

    navButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    sections.forEach((sec) => {
      sec.classList.toggle("visible", sec.id === target);
    });
  });
});

// Texto explicativo para cada print
const explicacoesPrints = {
  1: {
    titulo: "Print 1 – Portal Web Escola Fundão",
    texto:
      "Nesta imagem vemos o portal web da Escola Fundão a ser acedido a partir de um portátil na rede. " +
      "O endereço usado é um IP interno da rede (192.168.6.2), que aponta para o servidor Web configurado no Packet Tracer. " +
      "Este portal representa a camada de aplicação (HTTP) e mostra que o serviço web está funcional e acessível aos clientes.",
  },
  2: {
    titulo: "Print 2 – Topologia Geral da Rede",
    texto:
      "Aqui observamos a topologia lógica completa construída no Cisco Packet Tracer. " +
      "A rede possui vários servidores (DHCP, Web, DNS, E-mail, FTP), switches, pontos de acesso sem fios e clientes (portáteis, PCs e impressoras). " +
      "Esta vista demonstra a segmentação da rede e como todos os dispositivos estão interligados por meio de switches centrais.",
  },
  3: {
    titulo: "Print 3 – Simulação de Pacotes ICMP",
    texto:
      "Este print mostra o modo de simulação do Packet Tracer, onde são enviados pacotes ICMP (ping) entre diferentes dispositivos. " +
      'O estado "Successful" indica que a comunicação ponta-a-ponta está a funcionar, comprovando que as configurações de IP, gateway e rotas estão corretas.',
  },
  4: {
    titulo: "Print 4 – Servidores e Pontos de Acesso",
    texto:
      "Nesta imagem vê-se com mais detalhe a ligação dos servidores (DHCP, Web, DNS, E-mail, FTP) ao switch central, bem como os pontos de acesso WiFi " +
      "que distribuem conectividade sem fios para alunos, professores e convidados. Essa separação permite aplicar políticas de segurança distintas para cada grupo.",
  },
  5: {
    titulo: "Print 5 – Lista de Eventos e Protocolos",
    texto:
      "O painel de eventos exibe o caminho percorrido pelos pacotes na rede e quais protocolos estão a ser utilizados (por exemplo, STP, DNS, ARP, ICMP). " +
      "Cada linha mostra o dispositivo que processou o pacote e o tipo de evento, permitindo analisar e justificar o funcionamento da topologia.",
  },
  6: {
    titulo: "Print 6 – Configuração do Servidor DHCP",
    texto:
      "Neste print está a configuração do serviço DHCP. O pool 'serverPool' define o gateway padrão (192.168.6.2), o servidor DNS (192.168.6.3) " +
      "e o intervalo de endereços IP que serão atribuídos automaticamente aos clientes da rede. Esse serviço evita configurações manuais em cada dispositivo.",
  },
  7: {
    titulo: "Print 7 – Página Web (index.html)",
    texto:
      "Aqui observamos o código HTML/CSS da página web hospedada no servidor HTTP do Packet Tracer. " +
      "Esta página foi personalizada para representar o sistema de gestão escolar, mostrando como é possível integrar desenvolvimento web com simulação de rede.",
  },
  8: {
    titulo: "Print 8 – Configuração do Servidor DNS",
    texto:
      "Este print mostra o serviço DNS com vários registos A, associando nomes (laptop0, laptop1, pc0, etc.) aos respetivos endereços IP. " +
      "Dessa forma, os dispositivos podem ser acedidos por nome em vez de por IP, facilitando a gestão e a usabilidade na rede.",
  },
  9: {
    titulo: "Print 9 – Servidor de E-mail",
    texto:
      "Na configuração de E-mail vemos o domínio 'epfundao.edu.pt' e os utilizadores 'professor' e 'aluno', ambos com palavra-passe definida. " +
      "O servidor SMTP/POP3 está ativo, permitindo o envio e receção de mensagens entre as contas configuradas dentro da mesma rede escolar.",
  },
  10: {
    titulo: "Print 10 – Servidor FTP",
    texto:
      "O servidor FTP possui utilizadores com diferentes permissões (por exemplo, leitura apenas ou leitura/escrita). " +
      "Este serviço permite guardar e transferir ficheiros de configuração de equipamentos de rede e outros documentos, simulando um repositório interno da escola.",
  },
  11: {
    titulo: "Print 11 – WiFi Convidados",
    texto:
      "Aqui está configurado o Access Point para a rede 'WiFi_Convidados'. A autenticação está simplificada, adequada para visitantes, " +
      "mas ainda assim pode ser isolada do resto da infraestrutura para não comprometer a segurança dos serviços internos.",
  },
  12: {
    titulo: "Print 12 – WiFi Professores",
    texto:
      "O Access Point dos professores utiliza o SSID 'WiFi_Professores' com segurança WPA2-PSK e encriptação AES. " +
      "A chave pré‑partilhada garante que apenas professores autorizados acedem a esta rede, que pode ter prioridade de qualidade de serviço sobre as demais.",
  },
  13: {
    titulo: "Print 13 – WiFi Alunos",
    texto:
      "Neste print temos o SSID 'WiFi_Alunos', também com WPA2-PSK e AES. Embora seguro, este SSID pode ter políticas diferentes, " +
      "como limitação de largura de banda ou bloqueio de determinados serviços, para garantir o bom funcionamento da rede escolar.",
  },
  14: {
    titulo: "Print 14 – PC com IP via DHCP",
    texto:
      "A configuração de rede do PC mostra que ele obtém IP por DHCP. O endereço recebido está dentro do intervalo definido no servidor DHCP, " +
      "com gateway 192.168.6.2 e DNS 192.168.6.3, comprovando que o serviço de atribuição dinâmica está a funcionar corretamente.",
  },
  15: {
    titulo: "Print 15 – Impressora em Rede",
    texto:
      "Aqui vemos a impressora de rede configurada com endereço IP estático, gateway e servidor DNS definidos. " +
      "Isto garante que todos os dispositivos conhecem sempre o IP da impressora, facilitando a partilha do recurso de impressão entre alunos e professores.",
  },
};

const printCards = document.querySelectorAll(".print-card");
const printDetalhe = document.getElementById("print-detalhe");

printCards.forEach((card) => {
  card.addEventListener("click", () => {
    const id = card.dataset.print;
    const info = explicacoesPrints[id];
    if (!info) return;

    printDetalhe.innerHTML = `
      <h3>${info.titulo}</h3>
      <p>${info.texto}</p>
    `;
    printDetalhe.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

// Simulador CRUD
let utilizadores = [
  { id: 1, nome: "Ana Silva", email: "ana.silva@epfundao.edu.pt", tipo: "Aluno" },
  { id: 2, nome: "Carlos Pereira", email: "carlos.pereira@epfundao.edu.pt", tipo: "Professor" },
];
let proximoId = 3;

const form = document.getElementById("user-form");
const inputId = document.getElementById("user-id");
const inputNome = document.getElementById("nome");
const inputEmail = document.getElementById("email");
const inputTipo = document.getElementById("tipo");
const btnCancelar = document.getElementById("cancelar-edicao");
const tabelaBody = document.querySelector("#user-table tbody");
const filtroInput = document.getElementById("filtro");

function renderTabela() {
  const termo = filtroInput.value.toLowerCase();
  tabelaBody.innerHTML = "";

  utilizadores
    .filter(
      (u) =>
        u.nome.toLowerCase().includes(termo) ||
        u.email.toLowerCase().includes(termo)
    )
    .forEach((u) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${u.nome}</td>
        <td>${u.email}</td>
        <td>
          <span class="tag ${u.tipo === "Aluno" ? "aluno" : "professor"}">
            ${u.tipo}
          </span>
        </td>
        <td>
          <div class="acoes">
            <button type="button" class="btn editar" data-id="${u.id}">Editar</button>
            <button type="button" class="btn apagar" data-id="${u.id}">Apagar</button>
          </div>
        </td>
      `;
      tabelaBody.appendChild(tr);
    });
}

renderTabela();

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const id = inputId.value ? Number(inputId.value) : null;
  const nome = inputNome.value.trim();
  const email = inputEmail.value.trim();
  const tipo = inputTipo.value;

  if (!nome || !email) return;

  if (id) {
    // Update
    utilizadores = utilizadores.map((u) =>
      u.id === id ? { ...u, nome, email, tipo } : u
    );
  } else {
    // Create
    utilizadores.push({ id: proximoId++, nome, email, tipo });
  }

  form.reset();
  inputId.value = "";
  btnCancelar.hidden = true;
  renderTabela();
});

btnCancelar.addEventListener("click", () => {
  form.reset();
  inputId.value = "";
  btnCancelar.hidden = true;
});

tabelaBody.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLElement)) return;

  const botao = target.closest("button");
  if (!botao) return;

  const id = Number(botao.dataset.id);
  if (!id) return;

  if (botao.classList.contains("editar")) {
    const user = utilizadores.find((u) => u.id === id);
    if (!user) return;

    inputId.value = String(user.id);
    inputNome.value = user.nome;
    inputEmail.value = user.email;
    inputTipo.value = user.tipo;
    btnCancelar.hidden = false;
    document.getElementById("crud").scrollIntoView({ behavior: "smooth", block: "start" });
  } else if (botao.classList.contains("apagar")) {
    if (confirm("Tem a certeza que pretende apagar este registo?")) {
      utilizadores = utilizadores.filter((u) => u.id !== id);
      renderTabela();
    }
  }
});

filtroInput.addEventListener("input", renderTabela);