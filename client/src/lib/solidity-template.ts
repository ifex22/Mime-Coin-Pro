export function generateContractCode(
  name: string,
  symbol: string,
  supply: string,
  includeTax: boolean,
  marketingWallet: string,
  ownership: string
) {
  const cleanName = name.replace(/[^A-Za-z0-9 ]/g, "") || "MyToken";
  const cleanSym = symbol || "MTK";
  const cleanSupply = supply || "1000000000";

  let contract = `// SPDX-License-Identifier: MIT
pragma solidity ^0.8.17;

contract ${cleanSym}Token {
    string public name = "${cleanName}";
    string public symbol = "${cleanSym}";
    uint8 public decimals = 18;
    uint256 public totalSupply;
    mapping(address => uint256) public balanceOf;
    address public owner;
`;

  if (includeTax) {
    contract += `    address public marketingWallet = ${marketingWallet ? `"${marketingWallet}"` : "address(0)"};
    uint256 public taxRate = 3; // percent
`;
  }

  contract += `
    constructor() {
        owner = msg.sender;
        totalSupply = ${cleanSupply} * (10 ** 18);
        balanceOf[msg.sender] = totalSupply;
    }

    function transfer(address to, uint256 amt) external returns (bool) {
        require(balanceOf[msg.sender] >= amt, "No balance");
`;

  if (includeTax) {
    contract += `        uint256 tax = (amt * taxRate) / 100;
        uint256 sendAmount = amt - tax;
        balanceOf[msg.sender] -= amt;
        balanceOf[to] += sendAmount;
        balanceOf[marketingWallet] += tax;
        return true;
`;
  } else {
    contract += `        balanceOf[msg.sender] -= amt;
        balanceOf[to] += amt;
        return true;
`;
  }

  contract += `    }
}
`;

  return contract;
}
