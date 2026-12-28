const { expect } = require("chai");
const { createRequire } = require("node:module");
const { artifacts, ethers } = require("hardhat");

describe("Contract toolchain", function () {
  it("keeps elliptic out of the workspace lock", function () {
    const { packages } = require("../../package-lock.json");
    const matches = Object.entries(packages).filter(([path, pkg]) =>
      /(^|\/)node_modules\/elliptic$/.test(path) || pkg.name === "elliptic"
    );
    expect(matches).to.be.empty;
  });

  it("preserves ABI selectors and event topics in Hardhat and verification", async function () {
    const { abi } = await artifacts.readArtifact("WordOfChoiceLife");
    const current = new ethers.Interface(abi);
    for (const consumer of ["hardhat", "@nomicfoundation/hardhat-verify"]) {
      const load = createRequire(require.resolve(consumer));
      const legacy = new (load("@ethersproject/abi").Interface)(abi);
      for (const fragment of current.fragments) {
        if (fragment.type === "function" || fragment.type === "error") {
          expect(legacy.getSighash(fragment.format())).to.equal(fragment.selector);
        } else if (fragment.type === "event") {
          expect(legacy.getEventTopic(fragment.format())).to.equal(fragment.topicHash);
        }
      }
    }
  });
});
