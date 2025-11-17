const { ethers } = require("hardhat");

async function main() {
  const Token = await ethers.getContractFactory("TokenERC20");
  const token = await Token.deploy();
  await token.deployed();
  console.log("TokenERC20 deployed at:", token.address);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
