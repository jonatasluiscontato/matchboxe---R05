document.querySelectorAll('.match').forEach(button => {
  button.addEventListener('click', () => {
    alert("🔥 Match realizado com sucesso!");
  });
});

document.querySelectorAll('.bet').forEach(button => {
  button.addEventListener('click', () => {
    alert("💰 50 Fight Coins apostados com sucesso!");
  });
});
