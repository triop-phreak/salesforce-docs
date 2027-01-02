---
product: RPA
---

# Step 7: Publish the Automation to Exchange

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

After finishing the testing phase, the process moves to the production phase. It is time to create
an invocable run configuration, which publishes the process to Anypoint Exchange and enables
MuleSoft Composer to trigger the execution of this process.

Before you can create an invocable run configuration, ensure that you configured your Anypoint
Platform settings in RPA Manager. See
[Configure Anypoint Platform Credentials](../rpa-manager/organizationmanagement-settings#configure-anypoint-credentials)
for instructions.

## Step 7.1: Create an Invocable Run Configuration

To create an invocable run configuration for a process:

1.  In RPA Manager, go to **My RPA** > **My Processes**.

2.  Click the **MuleSoft newsletter sign-up** project.

3.  In the **Production configurations** panel, click **Create invocable run configuration**.

4.  Specify a **Configuration name**, for example, **Invocable RPA Process**, and click **Next**.

5.  Click **Next** (this process has no activity parameters).

6.  Click **Next** (this test has no user tasks).

7.  Select **Run in Secure Session** and click **Next**.

8.  Select the bot to carry out the execution and click **Save**.

9.  In the **Production configurations** table, click **Publish** > **Publish to Anypoint**.

## Next Steps

Now that you’ve published the process to Exchange, it is time to create a Composer flow that
triggers the execution of this RPA process.

Continue with [Step 8: Integrate the Automation with Composer Flows](automation-tutorial-composer)

## See Also

[Deploying Automations](../rpa-manager/processautomation-deploy)
