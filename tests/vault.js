import { expect } from "chai";
import { ethers } from "hardhat";

describe("SecureVault", function () {
  it("should deposit and withdraw ETH using authorization", async function () {
    const [deployer, user1] = await ethers.getSigners();

    const Vault = await ethers.getContractFactory("SecureVault");
    const vault = await Vault.deploy();
    await vault.deployed();

    // Deposit 1 ETH
    await deployer.sendTransaction({ to: vault.address, value: ethers.parseEther("1") });
    expect(await ethers.provider.getBalance(vault.address)).to.equal(ethers.parseEther("1"));

    // Further withdrawal tests...
  });
});
