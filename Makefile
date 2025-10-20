-include .env

.PHONY: all test clean deploy fund help install snapshot format anvil scopefile deploy-bridges

deploy:
	forge script script/DeployDTsla.s.sol:DeployDTslaScript \
	--rpc-url arbitrum-sepolia \
	--sender $(PUBLIC_KEY) \
	--account arbSepolia \
	--priority-gas-price 1 \
	--broadcast \
	--verify


test : forge test