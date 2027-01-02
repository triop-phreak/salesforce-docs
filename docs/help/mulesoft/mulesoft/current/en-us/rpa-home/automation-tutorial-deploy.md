---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 2c01eea2d92db9ff5af5fd3900bc0342c5b7c92566ab3105e18f1253d6819396
title: "Step 7: Publish the Automation to Exchange"
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-home/automation-tutorial-deploy.md
canonical_url: https://docs.mulesoft.com/rpa-home/automation-tutorial-deploy
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a12d358e746e1fe370f42c4915c63e41f20ad91f027734087ccc954c36f8072f
description: MuleSoft Documentation Site
products:
  - RPA
latest: true
---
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
[Configure Anypoint Platform Credentials](https://docs.mulesoft.com/rpa-manager/organizationmanagement-settings#configure-anypoint-credentials)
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

Continue with [Step 8: Integrate the Automation with Composer Flows](https://docs.mulesoft.com/rpa-home/automation-tutorial-composer)

## See Also

[Deploying Automations](https://docs.mulesoft.com/rpa-manager/processautomation-deploy)
