// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/*
|--------------------------------------------------------------------------
| AccessRoles – Centralized Role Definition Module
|--------------------------------------------------------------------------
|
| This module can be imported by larger systems to unify role definitions.
| It avoids hardcoding role names across multiple contracts and improves
| clarity during audits and code reviews.
|
|--------------------------------------------------------------------------
*/

import "@openzeppelin/contracts/access/AccessControl.sol";

contract AccessRoles is AccessControl {

    // Operational role for privileged actions
    bytes32 public constant OPERATOR_ROLE = keccak256("OPERATOR_ROLE");

    // Minter role for token/NFT issuance
    bytes32 public constant MINTER_ROLE = keccak256("MINTER_ROLE");

    constructor() {
        _grantRole(DEFAULT_ADMIN_ROLE, msg.sender);
    }
}
