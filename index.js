const refreshBtn = document.querySelector('.refresh-btn');
const API_KEY = 'https://api.binance.com/api/v3/ticker/price';
const coins = [
  {apiId: 'BTCUSDT', symbol: 'BTC', domId: 'btcPrice'},
  {apiId: 'ETHUSDT', symbol: 'ETH', domId: 'ethPrice'},
  {apiId: 'TONUSDT', symbol: 'TON', domId: 'tonPrice'},
  {apiId: 'SOLUSDT', symbol: 'SOL', domId: 'solPrice'},
  {apiId: 'BNBUSDT', symbol: 'BNB', domId: 'bnbPrice'},
];
let previousPrices = {};

// Fetch  Data
async function fetchPrices() {
  try {
    let response = await fetch(API_KEY);
    let data = await response.json();
    return data;
  }
  catch (e) {
    alert('We can\'t fetch the data ...');
    return [];
  }
}

// Update Coin
function updateCoin(coin, data) {
  const ticker = data.find((item) => item.symbol === coin.apiId);
  if (!ticker) return;
  const price = parseFloat(ticker.price);
  const prevPrice = previousPrices[ticker.symbol];
  const coinElement = document.getElementById(coin.domId);
  if (!coinElement) return;
  coinElement.textContent = `${price.toFixed(2)} $`;
  if (prevPrice !== undefined) {
    if (price > prevPrice) {
      coinElement.classList.add('currency__up');
      coinElement.classList.remove('currency__down');
    } else if (price < prevPrice) {
      coinElement.classList.add('currency__down');
      coinElement.classList.remove('currency__up');
    }
  } else {
    coinElement.classList.remove('currency__up', 'currency__down');
  }
  previousPrices[ticker.symbol] = price;
}

// Update all coins
function updateCoinsPrice(data) {
  coins.forEach((coin) => updateCoin(coin, data));
}

// Main function
async function getPrices() {
  let data = await fetchPrices();
  if (data.length === 0 || !Array.isArray(data)) {
    return;
  }
  updateCoinsPrice(data);
}

// Events
document.addEventListener('DOMContentLoaded', getPrices);
refreshBtn.addEventListener('click', getPrices);
