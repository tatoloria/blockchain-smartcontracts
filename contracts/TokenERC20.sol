// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/*
|--------------------------------------------------------------------------
| TokenERC20 – Enterprise-Grade ERC20 Token
|--------------------------------------------------------------------------
|
| This token is designed following industry best practices for fintech and
| Web3 platforms. It includes:
|   - Role-based minting (RBAC)
|   - Emergency pause mechanism
|   - OpenZeppelin security guarantees
|   - Clean architecture for maintainability and audits
|
| Suitable for:
|   - Digital wallets
|   - Payment rails
|   - Rewards / loyalty points
|   - Tokenized assets
|
|--------------------------------------------------------------------------
*/

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/AccessControl.sol";
import "@openzeppelin/contracts/security/Pausable.sol";

contract TokenERC20 is ERC20, AccessControl, Pausable {
    
    // Role for controlled minting. Follows RBAC best practices.
    bytes32 public constant MINTER_ROLE = keccak256("MINTER_ROLE");

    /*
     * @dev Initializes the token with admin control and initial supply.
     * Uses AccessControl instead of Ownable for enterprise-level extensibility.
     */
    constructor() ERC20("CarlosToken", "CRL") {
        _grantRole(DEFAULT_ADMIN_ROLE, msg.sender);
        _grantRole(MINTER_ROLE, msg.sender);

        // Initial supply of 1000 CRL tokens (adjustable)
        _mint(msg.sender, 1000 * 10 ** decimals());
    }

    /*
     * @dev Controlled token minting.
     * Prevents arbitrary inflation by restricting access to MINTER_ROLE.
     */
    function mint(address to, uint256 amount)
        external
        onlyRole(MINTER_ROLE)
    {
        require(to != address(0), "Invalid address");
        _mint(to, amount);
    }

    /*
     * @dev Emergency circuit breaker.
     * Halts transfers in case of compromise or suspicious activity.
     */
    function pause() external onlyRole(DEFAULT_ADMIN_ROLE) {
        _pause();
    }

    function unpause() external onlyRole(DEFAULT_ADMIN_ROLE) {
        _unpause();
    }

    /*
     * @dev Enforces pause logic on transfers.
     * Implements Checks-Effects-Interactions (CEI) pattern.
     */
    function _beforeTokenTransfer(
        address from,
        address to,
        uint256 value
    ) internal override whenNotPaused {
        super._beforeTokenTransfer(from, to, value);
    }
}
