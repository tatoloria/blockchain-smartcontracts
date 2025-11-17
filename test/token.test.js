const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("TokenERC20 (Enterprise Tests)", function () {
  
  let Token, token, owner, addr1, addr2;

  beforeEach(async function () {
    [owner, addr1, addr2] = await ethers.getSigners();
    Token = await ethers.getContractFactory("TokenERC20");
    token = await Token.deploy();
    await token.deployed();
  });

  // -----------------------------------------
  // Deployment
  // -----------------------------------------
  it("Should assign initial supply to deployer", async function () {
    const balance = await token.balanceOf(owner.address);
    expect(balance).to.be.gt(0);
  });

  it("Should set correct roles to deployer", async function () {
    expect(await token.hasRole(await token.DEFAULT_ADMIN_ROLE(), owner.address)).to.equal(true);
    expect(await token.hasRole(await token.MINTER_ROLE(), owner.address)).to.equal(true);
  });


  // -----------------------------------------
  // Minting
  // -----------------------------------------
  it("Owner with MINTER_ROLE can mint tokens", async function () {
    await token.mint(addr1.address, 100);
    expect(await token.balanceOf(addr1.address)).to.equal(100);
  });

  it("Non-minter should NOT be able to mint", async function () {
    await expect(
      token.connect(addr1).mint(owner.address, 50)
    ).to.be.revertedWith("Not a minter");
  });


  // -----------------------------------------
  // Transfers
  // -----------------------------------------
  it("Should allow token transfers", async function () {
    await token.transfer(addr1.address, 200);
    expect(await token.balanceOf(addr1.address)).to.equal(200);
  });


  // -----------------------------------------
  // Pausing
  // -----------------------------------------
  it("Admin can pause and prevent transfers", async function () {
    await token.pause();

    await expect(
      token.transfer(addr1.address, 1)
    ).to.be.revertedWith("Pausable: paused");
  });

  it("Non-admin should NOT pause", async function () {
    await expect(
      token.connect(addr1).pause()
    ).to.be.reverted;
  });


  // -----------------------------------------
  // Edge Cases
  // -----------------------------------------
  it("Should NOT mint to zero address", async function () {
    await expect(
      token.mint(ethers.constants.AddressZero, 100)
    ).to.be.revertedWith("Invalid address");
  });
});