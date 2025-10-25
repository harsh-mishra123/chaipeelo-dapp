const { buildModule } = require("@nomicfoundation/hardhat-ignition/modules");

module.exports = buildModule("ChaiModule", (m) => {
  // Deploy the chai contract (no constructor arguments)
  const chai = m.contract("chai");

  // Return deployed instance so we can interact later if needed
  return { chai };
});
