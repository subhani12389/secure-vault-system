// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract AuthorizationManager {
    address public owner;

    mapping(address => bool) private authorized;

    event Authorized(address indexed user);
    event Revoked(address indexed user);

    modifier onlyOwner() {
        require(msg.sender == owner, "Not owner");
        _;
    }

    constructor() {
        owner = msg.sender;
    }

    // ✅ THIS FUNCTION FIXES YOUR TEST FAILURE
    function authorize(address user) external onlyOwner {
        authorized[user] = true;
        emit Authorized(user);
    }

    function revoke(address user) external onlyOwner {
        authorized[user] = false;
        emit Revoked(user);
    }

    function isAuthorized(address user) external view returns (bool) {
        return authorized[user];
    }
}
