/* ─── SHARED AUTH + DATA STORE (localStorage) ─────────── */
(function () {
  const KEY_USER = 'cdc-current-user';
  const KEY_DATA = 'cdc-data';

  // Demo accounts
  const DEMO_USERS = [
    { email: 'admin@casadecha.com', password: 'admin123', name: 'Oscar Almeida', role: 'admin' },
    { email: 'colab@casadecha.com', password: 'colab123', name: 'Mariana Vieira', role: 'colaborador' },
    { email: 'usuario@casadecha.com', password: 'user123', name: 'Helena Castro', role: 'usuario' },
  ];

  // Initial seed data
  const SEED = {
    cardapio: [
      { id: 1, nome: 'Chá Earl Grey Imperial', categoria: 'Chás', preco: 22, descricao: 'Bergamota italiana com notas cítricas e florais.', img: 'img/cardapio.jpg', ativo: true },
      { id: 2, nome: 'Sencha Verde Premium', categoria: 'Chás', preco: 24, descricao: 'Folha jovem japonesa, vegetal e refrescante.', img: 'img/cardapio.jpg', ativo: true },
      { id: 3, nome: 'Chá Branco Pai Mu Tan', categoria: 'Chás', preco: 28, descricao: 'Brotos selecionados, doçura sutil de mel.', img: 'img/cardapio.jpg', ativo: true },
      { id: 4, nome: 'Scones com Clotted Cream', categoria: 'Doces', preco: 32, descricao: 'Receita tradicional inglesa, geleia da casa.', img: 'img/food.jpg', ativo: true },
      { id: 5, nome: 'Tarte de Limão Siciliano', categoria: 'Doces', preco: 28, descricao: 'Massa folhada amanteigada, merengue tostado.', img: 'img/food.jpg', ativo: true },
      { id: 6, nome: 'Sanduíche de Pepino', categoria: 'Salgados', preco: 26, descricao: 'Pão brioche, cream cheese e dill fresco.', img: 'img/food.jpg', ativo: true },
      { id: 7, nome: 'Quiche Lorraine', categoria: 'Salgados', preco: 34, descricao: 'Massa quebrada, bacon defumado, gruyère.', img: 'img/food.jpg', ativo: true },
      { id: 8, nome: 'High Tea Completo', categoria: 'Combos', preco: 145, descricao: 'Seleção curada de chás, doces e salgados.', img: 'img/food.jpg', ativo: true },
    ],
    pedidos: [
      { id: 101, mesa: 3, itens: [{ nome: 'Chá Earl Grey Imperial', qtd: 2 }, { nome: 'Scones com Clotted Cream', qtd: 1 }], status: 'novo', total: 76, hora: '14:32' },
      { id: 102, mesa: 7, itens: [{ nome: 'High Tea Completo', qtd: 2 }], status: 'preparo', total: 290, hora: '14:18' },
      { id: 103, mesa: 1, itens: [{ nome: 'Sencha Verde Premium', qtd: 1 }, { nome: 'Tarte de Limão Siciliano', qtd: 2 }], status: 'pronto', total: 80, hora: '14:05' },
      { id: 104, mesa: 5, itens: [{ nome: 'Quiche Lorraine', qtd: 1 }, { nome: 'Chá Branco Pai Mu Tan', qtd: 1 }], status: 'entregue', total: 62, hora: '13:48' },
    ],
    mesas: Array.from({ length: 12 }, (_, i) => ({
      num: i + 1,
      capacidade: [2, 2, 4, 4, 4, 6, 2, 4, 6, 8, 4, 2][i],
      status: ['ocupada', 'livre', 'ocupada', 'reservada', 'livre', 'ocupada', 'livre', 'livre', 'reservada', 'livre', 'ocupada', 'livre'][i],
    })),
    usuarios: [
      { id: 1, nome: 'Oscar Almeida', email: 'admin@casadecha.com', role: 'admin', criado: '2024-08-01' },
      { id: 2, nome: 'Mariana Vieira', email: 'colab@casadecha.com', role: 'colaborador', criado: '2024-09-12' },
      { id: 3, nome: 'Helena Castro', email: 'usuario@casadecha.com', role: 'usuario', criado: '2025-01-20' },
      { id: 4, nome: 'Lucas Ferreira', email: 'lucas@email.com', role: 'usuario', criado: '2025-02-14' },
      { id: 5, nome: 'Beatriz Lopes', email: 'bia@email.com', role: 'usuario', criado: '2025-03-03' },
      { id: 6, nome: 'Pedro Santos', email: 'pedro@casadecha.com', role: 'colaborador', criado: '2025-03-21' },
    ],
    reservas: [
      { id: 1, cliente: 'Helena Castro', data: '2025-04-25', hora: '15:00', pessoas: 2, status: 'confirmada' },
      { id: 2, cliente: 'Lucas Ferreira', data: '2025-04-26', hora: '17:30', pessoas: 4, status: 'pendente' },
    ],
    carrinho: [],
    meusPedidos: [
      { id: 'P-2451', data: '2025-04-18', total: 92, status: 'entregue', itens: 3 },
      { id: 'P-2422', data: '2025-04-10', total: 145, status: 'entregue', itens: 1 },
    ],
  };

  function getData() {
    let d = localStorage.getItem(KEY_DATA);
    if (!d) {
      localStorage.setItem(KEY_DATA, JSON.stringify(SEED));
      return JSON.parse(JSON.stringify(SEED));
    }
    return JSON.parse(d);
  }
  function setData(d) { localStorage.setItem(KEY_DATA, JSON.stringify(d)); }
  function resetData() { localStorage.removeItem(KEY_DATA); }

  function login(email, password, role) {
    const u = DEMO_USERS.find(x => x.email === email && x.password === password && x.role === role);
    if (!u) return null;
    const session = { email: u.email, name: u.name, role: u.role };
    localStorage.setItem(KEY_USER, JSON.stringify(session));
    return session;
  }
  function currentUser() {
    const s = localStorage.getItem(KEY_USER);
    return s ? JSON.parse(s) : null;
  }
  function logout() {
    localStorage.removeItem(KEY_USER);
    window.location.href = 'login.html';
  }
  function requireRole(role) {
    const u = currentUser();
    if (!u) { window.location.href = 'login.html'; return null; }
    if (u.role !== role) { window.location.href = 'login.html'; return null; }
    return u;
  }

  // Toast helper
  function toast(msg, type = 'success') {
    let t = document.getElementById('toast');
    if (!t) {
      t = document.createElement('div');
      t.id = 'toast';
      t.className = 'toast';
      document.body.appendChild(t);
    }
    t.className = 'toast ' + type;
    t.textContent = msg;
    requestAnimationFrame(() => t.classList.add('show'));
    clearTimeout(t._timer);
    t._timer = setTimeout(() => t.classList.remove('show'), 2400);
  }

  window.CDC = { getData, setData, resetData, login, logout, currentUser, requireRole, toast, DEMO_USERS };
})();
