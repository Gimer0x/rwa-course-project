if (secrets.alpacaKey === "" || secrets.alpacaSecret === "") {
  throw Error("need alpaca keys")
}

const alpacaRequest = Functions.makeHttpRequest({
  url: "https://paper-api.alpaca.markets/v2/account",
  headers: {
    "accept": "application/json",
    "APCA-API-KEY-ID": secrets.alpacaKey,
    "APCA-API-SECRET-KEY": secrets.alpacaSecret,
  },
})

const [response] = await Promise.all([alpacaRequest])

console.log(response);

const portfolioBalance = parseFloat(response.data.portfolio_value)

// return as uint256 scaled to 1e18
return Functions.encodeUint256(Math.round(portfolioBalance * 1e18))