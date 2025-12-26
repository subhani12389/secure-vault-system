import hre from "hardhat";

async function main() {
  // Deploy AuthorizationManager
  const AuthManager = await hre.ethers.getContractFactory("AuthorizationManager");
  const authManager = await AuthManager.deploy();
  console.log("AuthorizationManager deployed to:", authManager.target);

  // Deploy SecureVault with AuthorizationManager address
  const Vault = await hre.ethers.getContractFactory("SecureVault");
  const vault = await Vault.deploy(authManager.target);
  console.log("SecureVault deployed to:", vault.target);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
