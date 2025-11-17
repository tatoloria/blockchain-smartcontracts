task("verify-contract", "Verify a deployed contract")
  .addParam("address")
  .addParam("args")
  .setAction(async (taskArgs) => {
    await run("verify:verify", {
      address: taskArgs.address,
      constructorArguments: JSON.parse(taskArgs.args),
    });
  });
