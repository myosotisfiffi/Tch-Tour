// Exibir o formulário após 5 segundos
setTimeout(() => {
    document.getElementById('formContainer').style.display = 'block';
}, 5000);


// Fecha o formulário ao clicar no X
document.getElementById('closeBtn').addEventListener('click', function() {
    document.getElementById('formContainer').style.display = 'none';
});


// Reabre quando quiser
function abrirFormulario() {
    document.getElementById('formContainer').style.display = 'block';
}
// Referências
const formContainer = document.getElementById('formContainer');
const formBackdrop = document.getElementById('formBackdrop');
const closeBtn = document.getElementById('closeBtn');

// Função para abrir modal
function abrirFormulario() {
  formBackdrop.classList.add('show');
  formContainer.classList.add('show');
  formBackdrop.setAttribute('aria-hidden', 'false');
  formContainer.setAttribute('aria-hidden', 'false');
}

// Função para fechar modal
function fecharFormulario() {
  // animação de saída suave
  formContainer.classList.remove('show');
  formBackdrop.classList.remove('show');

  // após transição, escondemos display para evitar foco perdido
  setTimeout(() => {
    formContainer.style.display = 'none';
    formBackdrop.style.display = 'none';
    formBackdrop.setAttribute('aria-hidden', 'true');
    formContainer.setAttribute('aria-hidden', 'true');
  }, 300);
}

// Ao abrir, garantimos display:block antes de adicionar classe .show
function mostrarComDisplay() {
  formContainer.style.display = 'block';
  formBackdrop.style.display = 'block';
  // pequeno timeout para forçar o browser aplicar display antes da transição
  requestAnimationFrame(() => {
    abrirFormulario();
  });
}

// Exibe o formulário após 5 segundos (altere o tempo se precisar)
setTimeout(() => {
  mostrarComDisplay();
}, 5000);

// Eventos de fechar
closeBtn.addEventListener('click', fecharFormulario);

// Fecha clicando no backdrop
formBackdrop.addEventListener('click', fecharFormulario);

// Fecha com ESC
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    fecharFormulario();
  }
});
// só mostrar se não houver sido mostrado antes
if (!localStorage.getItem('formShown')) {
  setTimeout(() => {
    mostrarComDisplay();
    localStorage.setItem('formShown', 'true');
  }, 5000);
}


// ------------------------------
// SEU CÓDIGO DE CONTATOS (opcional)
// ------------------------------
const form = document.getElementById('contacForm');
const nameInput = document.getElementById('name');

async function loadContacts() {
    try {
        const response = await fetch('http://localhost:3000/contact');
        const contacts = await response.json();

        contactList.innerHTML = '';
        contacts.forEach(contact => {
            const li = document.createElement('li');
            li.innerHTML = `
                ${contact.name} - ${contact.email}
                <button onclick="editContact(${contact.id}, '${contact.name}', '${contact.email}')">Editar</button>
                <button class="delete" onclick="deleteContact(${contact.id})">Excluir</button>
            `;
            contactList.appendChild(li);
        });

    } catch (error) {
        console.error("Erro ao carregar contatos:", error);
    }
}

loadContacts();
