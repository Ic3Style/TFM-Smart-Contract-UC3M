const MainContract = artifacts.require("MainContract");

contract("MainContract", () => {
  before(async () => {
    this.MainContract = await MainContract.deployed();
  });

  it("Migrate deployed successfully", async () => {
    const address = await this.MainContract.address;

    assert.notEqual(address, null);
    assert.notEqual(address, undefined);
    assert.notEqual(address, 0x0);
    assert.notEqual(address, "");
  });

});