const { ethers } = require("hardhat");

async function main() {
  const NFT = await ethers.getContractFactory("NFTCollection");
  const nft = await NFT.deploy(
    "PerlitaNFT",
    "PRL",
    "ipfs://YOUR_BASE_URI/",
    "0xYourRoyaltyReceiverHere",
    500
  );
  await nft.deployed();
  console.log("NFTCollection deployed at:", nft.address);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
