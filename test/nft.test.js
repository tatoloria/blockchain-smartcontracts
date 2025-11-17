const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("NFTCollection (Enterprise Tests)", function () {

  let NFT, nft, owner, addr1, addr2;

  beforeEach(async function () {
    [owner, addr1, addr2] = await ethers.getSigners();

    NFT = await ethers.getContractFactory("NFTCollection");
    nft = await NFT.deploy(
      "PerlitaNFT",
      "PRL",
      "ipfs://test-base/",
      owner.address,
      500 // 5%
    );
    await nft.deployed();
  });


  // -----------------------------------------
  // Deployment
  // -----------------------------------------
  it("Should deploy with correct name and symbol", async function () {
    expect(await nft.name()).to.equal("PerlitaNFT");
    expect(await nft.symbol()).to.equal("PRL");
  });

  it("Should assign roles to deployer", async function () {
    expect(await nft.hasRole(await nft.DEFAULT_ADMIN_ROLE(), owner.address)).to.equal(true);
    expect(await nft.hasRole(await nft.MINTER_ROLE(), owner.address)).to.equal(true);
  });


  // -----------------------------------------
  // Minting
  // -----------------------------------------
  it("Minter can mint NFTs", async function () {
    await nft.safeMint(addr1.address);
    expect(await nft.ownerOf(0)).to.equal(addr1.address);
  });

  it("Non-minter cannot mint NFTs", async function () {
    await expect(
      nft.connect(addr1).safeMint(addr1.address)
    ).to.be.reverted;
  });

  it("Mint should fail for zero address", async function () {
    await expect(
      nft.safeMint(ethers.constants.AddressZero)
    ).to.be.revertedWith("Invalid receiver");
  });


  // -----------------------------------------
  // Metadata
  // -----------------------------------------
  it("Should return correct baseURI", async function () {
    await nft.safeMint(addr1.address);
    expect(await nft.tokenURI(0)).to.equal("ipfs://test-base/0");
  });

  it("Admin can update baseURI", async function () {
    await nft.setBaseURI("ipfs://new-base/");

    await nft.safeMint(addr1.address);
    expect(await nft.tokenURI(0)).to.equal("ipfs://new-base/0");
  });


  // -----------------------------------------
  // Royalties (EIP-2981)
  // -----------------------------------------
  it("Should return correct royalty info", async function () {
    await nft.safeMint(addr1.address);
    const salePrice = 10000;

    const [receiver, royaltyAmount] = await nft.royaltyInfo(0, salePrice);
    expect(receiver).to.equal(owner.address);
    expect(royaltyAmount).to.equal(500); // 5%
  });

  it("Should reject royaltyReceiver = zero address", async function () {
    const NFT_F = await ethers.getContractFactory("NFTCollection");
    
    await expect(
      NFT_F.deploy(
        "TEST",
        "TST",
        "ipfs://abc/",
        ethers.constants.AddressZero,
        500
      )
    ).to.be.revertedWith("Invalid royalty receiver");
  });


  it("Should reject excessive royalty fees", async function () {
    const NFT_F = await ethers.getContractFactory("NFTCollection");
    
    await expect(
      NFT_F.deploy(
        "TEST",
        "TST",
        "ipfs://abc/",
        owner.address,
        2000 // 20%, too high
      )
    ).to.be.revertedWith("Royalties too high");
  });


  // -----------------------------------------
  // Edge Cases
  // -----------------------------------------
  it("Should increment token IDs sequentially", async function () {
    await nft.safeMint(addr1.address);
    await nft.safeMint(addr1.address);

    expect(await nft.ownerOf(0)).to.equal(addr1.address);
    expect(await nft.ownerOf(1)).to.equal(addr1.address);
  });

});