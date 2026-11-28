// app.js - salva e lê os cadastros (nome, e-mail e mensagem) no Firestore (coleção "usuarios")
import { db } from "./firebase.js";
import {
  collection, addDoc, serverTimestamp, query, orderBy, limit, getDocs
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const formulario = document.getElementById("form-cadastro");
const inputNome = document.getElementById("nome");
const inputEmail = document.getElementById("email");
const inputMensagem = document.getElementById("mensagem");
const aviso = document.getElementById("aviso");
const lista = document.getElementById("lista");
const botao = document.getElementById("btn-cadastrar");

// ---------- SALVAR ----------
formulario.addEventListener("submit", async (evento) => {
  evento.preventDefault(); // impede a página de recarregar

  const nome = inputNome.value.trim();
  const email = inputEmail.value.trim();
  const mensagem = inputMensagem.value.trim();

  const okNome = nome.length > 0 && nome.length <= 100;
  const okEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const okMensagem = mensagem.length > 0 && mensagem.length <= 500;

  document.getElementById("erro-nome").classList.toggle("d-none", okNome);
  document.getElementById("erro-email").classList.toggle("d-none", okEmail);
  document.getElementById("erro-mensagem").classList.toggle("d-none", okMensagem);
  if (!okNome || !okEmail || !okMensagem) return;

  botao.disabled = true;
  aviso.className = "text-center small mt-3";
  aviso.textContent = "Enviando...";

  try {
    await addDoc(collection(db, "usuarios"), {
      nome: nome,
      email: email,
      mensagem: mensagem,
      criadoEm: serverTimestamp()
    });
    aviso.className = "text-center small mt-3 text-success fw-bold";
    aviso.textContent = "Mensagem enviada com sucesso!";
    formulario.reset();
    carregarUsuarios();
  } catch (erro) {
    console.error(erro);
    aviso.className = "text-center small mt-3 text-danger fw-bold";
    aviso.textContent = "Erro ao enviar. Aperte F12 e veja o Console.";
  } finally {
    botao.disabled = false;
  }
});

// ---------- LER ----------
async function carregarUsuarios() {
  lista.innerHTML = "";
  try {
    const consulta = query(collection(db, "usuarios"), orderBy("criadoEm", "desc"), limit(5));
    const resultado = await getDocs(consulta);

    if (resultado.empty) {
      lista.innerHTML = '<li class="list-group-item bg-transparent text-center">Nenhuma mensagem ainda.</li>';
      return;
    }

    resultado.forEach((doc) => {
      const item = document.createElement("li");
      item.className = "list-group-item bg-transparent";
      // mostramos nome e mensagem (o e-mail fica guardado, mas não é exibido)
      const dados = doc.data();
      item.textContent = dados.nome + ": " + dados.mensagem;
      lista.appendChild(item);
    });
  } catch (erro) {
    console.error(erro);
    lista.innerHTML = '<li class="list-group-item bg-transparent text-danger">Não foi possível carregar a lista.</li>';
  }
}

carregarUsuarios();
