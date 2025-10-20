if (secrets.alpacaKey === "" || secrets.alpacaSecret === "") {
    throw Error("need alpaca keys")
  }

// Make the HTTP request and await result directly
const response = await Functions.makeHttpRequest({
  url: "https://paper-api.alpaca.markets/v2/positions",
  headers: {
    accept: "application/json",
    "APCA-API-KEY-ID": secrets.alpacaKey,
    "APCA-API-SECRET-KEY": secrets.alpacaSecret,
  },
})

// Extract just the first position to fit under 256 bytes
let result = {}
if (response && response.data && response.data.length > 0) {
  result = {
    symbol: response.data[0].symbol,
    qty: response.data[0].qty,
  }
}

const tslaBalance = parseFloat(result.qty)

return Functions.encodeUint256(Math.round( tslaBalance * 1e18))