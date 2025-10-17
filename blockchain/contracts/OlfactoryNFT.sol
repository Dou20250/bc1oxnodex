// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract OlfactoryNFT is ERC721, Ownable {
    constructor() ERC721("Olfactory NFT", "OLF") Ownable(msg.sender) {}

    function safeMint(address to, uint256 tokenId) public onlyOwner {
        _safeMint(to, tokenId);
    }

    // The following functions are overridden to make the NFT soulbound.
    // They will revert if anyone attempts to transfer the NFT.

    function transferFrom(address from, address to, uint256 tokenId) public virtual override {
        revert("Soulbound: cannot be transferred");
    }

    function safeTransferFrom(address from, address to, uint256 tokenId, bytes memory data) public virtual override {
        revert("Soulbound: cannot be transferred");
    }

    function approve(address to, uint256 tokenId) public virtual override {
        revert("Soulbound: cannot be transferred");
    }

    function setApprovalForAll(address operator, bool approved) public virtual override {
        revert("Soulbound: cannot be transferred");
    }
}