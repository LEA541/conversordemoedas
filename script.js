document.getElementById('convert').addEventListener('click', async () => {
  const amount = document.getElementById('amount').value;
  const currency = document.getElementById('currency').value;
  const result = document.getElementById('result');

  if (!amount) {
    result.innerHTML = "Por favor, insira um valor em reais.";
    return;
  }

  try {
    // Chamada à API gratuita de câmbio
    const response = await fetch(`https://api.exchangerate-api.com/v4/latest/BRL`);
    const data = await response.json();

    const rate = data.rates[currency];
    const converted = (amount * rate).toFixed(2);

    result.innerHTML = `${amount} BRL = ${converted} ${currency}`;
  } catch (error) {
    result.innerHTML = "Erro ao obter taxa de câmbio. Tente novamente.";
    console.error(error);
  }
});

