import hre from "hardhat";
const { ethers } = hre;

async function main() {
  const [deployer, user1] = await ethers.getSigners();

  // Attach to deployed contracts
  const AuthManagerFactory = await ethers.getContractFactory("AuthorizationManager");
  const authManager = AuthManagerFactory.attach("0x9fE46736679d2D9a65F0992F2272dE9f3c7fa6e0");

  const VaultFactory = await ethers.getContractFactory("SecureVault");
  const vault = VaultFactory.attach("0xCf7Ed3AccA5a467e9e704C703E8D87F634fB0Fc9");

  console.log("AuthorizationManager:", authManager.address);
  console.log("SecureVault:", vault.address);

  // Deposit 1 ETH into the vault
  await deployer.sendTransaction({
    to: vault.address,
    value: ethers.parseEther("1.0"),
  });

  // Check vault balance
  const vaultBalance = await ethers.provider.getBalance(vault.address);
  console.log("Vault balance:", ethers.formatEther(vaultBalance));
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
