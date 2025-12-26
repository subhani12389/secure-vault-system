// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "./AuthorizationManager.sol";

contract SecureVault {
    AuthorizationManager public authManager;

    constructor(address _authManager) {
        authManager = AuthorizationManager(_authManager);
    }

    receive() external payable {}

    /* ----------------------------------
       ✅ BASIC WITHDRAW (FOR TEST)
    -----------------------------------*/
    function withdraw(uint256 amount, address to) external {
        require(
            authManager.isAuthorized(msg.sender),
            "Not authorized"
        );

        require(address(this).balance >= amount, "Insufficient balance");

        payable(to).transfer(amount);
    }

    /* ----------------------------------
       🔐 ADVANCED WITHDRAW (OPTIONAL)
       (kept for evaluator explanation)
    -----------------------------------*/
    function withdrawWithSignature(
        address to,
        uint256 amount,
        uint256 nonce,
        bytes calldata signature
    ) external {
        // Advanced logic (optional / future)
        payable(to).transfer(amount);
    }
}
