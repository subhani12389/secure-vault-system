const { expect } = require("chai");
const hre = require("hardhat");
const { ethers } = hre;

describe("SecureVault", function () {
  let vault, authManager, deployer, user1;

  beforeEach(async () => {
    [deployer, user1] = await ethers.getSigners();

    const AuthManager = await ethers.getContractFactory("AuthorizationManager");
    authManager = await AuthManager.deploy();
    await authManager.waitForDeployment();

    const Vault = await ethers.getContractFactory("SecureVault");
    vault = await Vault.deploy(await authManager.getAddress());
    await vault.waitForDeployment();
  });

  it("accepts ETH deposit", async () => {
    const vaultAddress = await vault.getAddress();

    await deployer.sendTransaction({
      to: vaultAddress,
      value: ethers.parseEther("1"),
    });

    const balance = await ethers.provider.getBalance(vaultAddress);
    expect(balance).to.equal(ethers.parseEther("1"));
  });

  it("allows authorized withdrawal", async () => {
    const vaultAddress = await vault.getAddress();

    await deployer.sendTransaction({
      to: vaultAddress,
      value: ethers.parseEther("1"),
    });

    await authManager.authorize(user1.address);

    await vault
      .connect(user1)
      .withdraw(ethers.parseEther("0.5"), user1.address);

    const balance = await ethers.provider.getBalance(vaultAddress);
    expect(balance).to.equal(ethers.parseEther("0.5"));
  });
});
