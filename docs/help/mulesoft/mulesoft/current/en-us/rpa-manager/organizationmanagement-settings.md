---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b9471fdce3b73120112d373e394fc6a19249e8abf4c8c33ee8e8e61797d607ac
title: Configure Organization Settings
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-manager/organizationmanagement-settings.md
canonical_url: https://docs.mulesoft.com/rpa-manager/organizationmanagement-settings
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a91161bdd40f476d38a6d75b1935d8b963c3f464896d230bb14fe2f8e30f60ce
description: MuleSoft Documentation Site
products:
  - RPA Manager
latest: true
---
---
product: RPA Manager
---

# Configure Organization Settings

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

This topic is affected by the
[Anypoint Platform integration](https://docs.mulesoft.com/rpa-home/anypoint-migration-overview).

If you use an Anypoint account to login to RPA Manager, refer to the
[**Settings** documentation](https://docs.mulesoft.com/rpa-manager/settings-overview).

If you use an RPA account to login to RPA Manager, the **Settings** view enables you to configure
the currency and decimal sign to show in RPA Manager modules and configure your Anypoint Platform
credentials, which enables you to publish a process automation to Anypoint Exchange.

## Before You Begin

- Ask an administrator to assign you the required privileges:

  <table><colgroup><col> <col></colgroup><thead><tr><th>Action</th><th>Privilege</th></tr></thead><tbody><tr><td><p>View configured settings for your organization.</p></td><td><p>Organization Management Open</p></td></tr><tr><td><p>Add or modify settings for your organization.</p></td><td><p>Organization Management Administration</p></td></tr></tbody></table>

## Configure Currency and Decimal Sign

To configure the currency and decimal sign to show in RPA Manager modules:

1.  In the **Organization Management** module, click **Settings**.

2.  Ensure you are in the **General** tab.

3.  Configure the following values:

    - **Currency**

      The currency symbol RPA Manager shows in modules and dashboards.

    - **Decimal Sign**

      The decimal sign RPA Manager uses to show fractional numbers in modules and dashboards.

4.  Click **Save**

## Configure Anypoint Platform Credentials

Before you can connect with your Anypoint Platform account, ensure that you have configured a
Connected App in Access Management to enable the RPA Connection. See
[Configure a Connected App in Access Management](https://docs.mulesoft.com/rpa-home/publish-process-automation-exchange#configure-connected-app-rpa)
for instructions on creating a Connected App.

To connect RPA Manager with your Anypoint Platform account:

1.  In the **Organization Management** module, click **Settings**.

2.  Select the **Anypoint** tab.

3.  Click **Configure Settings** and provide the following values:

    - **Client Id**

      The Client Id of the Connected App in Access Management.

    - **Client Secret**

      The Client Secret of the Connected App in Access Management.

    - **Domain**

      The URL of your Anypoint Platform instance you connect to.

4.  Click **Next**.

5.  Select the **Anypoint Organization** to connect to.

6.  Click **Finish**.

## See Also

- [Publish a Process Automation to Anypoint Exchange](https://docs.mulesoft.com/rpa-manager/processautomation-deploy#publish-automation)
