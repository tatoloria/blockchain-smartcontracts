// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/*
|--------------------------------------------------------------------------
| NFTCollection – Enterprise-Ready ERC721 With Royalties
|--------------------------------------------------------------------------
|
| This contract supports:
|   - ERC721 NFTs
|   - EIP-2981 royalties (fully marketplace compatible)
|   - Role-based minting (RBAC)
|   - Configurable metadata base URI
|   - Token ID auto-increment
|
| Ideal for:
|   - Generative collections
|   - IA-generated art collections
|   - Web3 gaming assets
|   - Membership NFTs
|
|--------------------------------------------------------------------------
*/

import "@openzeppelin/contracts/token/ERC721/extensions/ERC721Royalty.sol";
import "@openzeppelin/contracts/access/AccessControl.sol";
import "@openzeppelin/contracts/utils/Counters.sol";

contract NFTCollection is ERC721Royalty, AccessControl {
    using Counters for Counters.Counter;

    // Token ID counter (safe auto-increment)
    Counters.Counter private _tokenIdCounter;

    // Minter role for controlled supply
    bytes32 public constant MINTER_ROLE = keccak256("MINTER_ROLE");

    // Metadata base URI
    string private baseURI;

    /*
     * @notice Deploys an ERC721 collection with:
     *         - Name & symbol
     *         - Base URI
     *         - Default royalty receiver and percentage
     */
    constructor(
        string memory _name,
        string memory _symbol,
        string memory _baseURI,
        address royaltyReceiver,
        uint96 royaltyFeesInBips
    ) ERC721(_name, _symbol) {
        
        require(royaltyReceiver != address(0), "Invalid royalty receiver");
        require(royaltyFeesInBips <= 1000, "Royalties too high"); // máx 10%

        baseURI = _baseURI;

        // Set royalty info (EIP-2981 standardized)
        _setDefaultRoyalty(royaltyReceiver, royaltyFeesInBips);

        // Assign roles to deployer
        _grantRole(DEFAULT_ADMIN_ROLE, msg.sender);
        _grantRole(MINTER_ROLE, msg.sender);
    }

    /*
     * @notice Mints a new NFT safely to the specified address.
     * Only MINTER_ROLE can call this function.
     */
    function safeMint(address to)
        external
        onlyRole(MINTER_ROLE)
    {
        require(to != address(0), "Invalid receiver");

        // Auto-increment tokenID
        uint256 tokenId = _tokenIdCounter.current();
        _tokenIdCounter.increment();

        _safeMint(to, tokenId);
    }

    /*
     * @notice Updates metadata base URI (e.g., updating IPFS folder).
     * Only admin can modify metadata configuration.
     */
    function setBaseURI(string memory _uri)
        external
        onlyRole(DEFAULT_ADMIN_ROLE)
    {
        baseURI = _uri;
    }

    /*
     * @dev Internal override for base URI resolution.
     */
    function _baseURI()
        internal
        view
        override
        returns (string memory)
    {
        return baseURI;
    }
}
