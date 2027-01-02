---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c0c6651babcc8d7390f5a2dd1f27097ba968873176365bec3f2dbb20d6c05d31
title: Publishing Automation Assets to Anypoint Exchange
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-home/publish-process-automation-exchange.md
canonical_url: https://docs.mulesoft.com/rpa-home/publish-process-automation-exchange
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 64700df5bdf83c1efb919ab1cde022bfab17f724caa3e6168a4ac82362f39645
description: MuleSoft Documentation Site
products:
  - RPA
latest: true
---
---
product: RPA
---

# Publishing Automation Assets to Anypoint Exchange

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

You can connect RPA Manager with your Anypoint Platform account, which enables you to publish a
process automation to Exchange. Connecting RPA Manager with your Anypoint Platform account requires
a Connected App with the scope RPA Integrator configured in Access Management.

To publish automation assets to Exchange:

1.  [Configure a Connected App in Access Management](#configure-connected-app-rpa).

2.  Connect RPA Manager with your Anypoint Platform Account.

    See
    [Configure Anypoint Platform Credentials](https://docs.mulesoft.com/rpa-manager/organizationmanagement-settings#configure-anypoint-credentials)
    for instructions.

3.  Publish a Process Automation to Anypoint Exchange.

    See
    [Publish a Process Automation to Anypoint Exchange](https://docs.mulesoft.com/rpa-manager/processautomation-deploy#publish-automation)
    for instructions.

## Configure a Connected App in Access Management

To create a Connected App in your Anypoint Platform account:

1.  Log in to [Anypoint Platform](https://anypoint.mulesoft.com/).

2.  Open **Access Management**.

3.  On the navigation panel, click **Connected Apps**.

4.  Click **Create App**.

5.  Specify a **Name** for the Connected App.

6.  In **Type**, select **App acts on its own behalf(client credentials)**.

    ![The Connected App creation window](/mulesoft/current/en-us/rpa-home/_images/share-assets-connected-app-type.png)

7.  Click **Add Scopes**.

8.  In the filter box, type **RPA** and select **RPA Integrator** among the results.

    ![The Scopes selection window](/mulesoft/current/en-us/rpa-home/_images/share-assets-connected-app-scopes.png)

9.  Click **Next**.

10. Select a **Business Group** and click **Review**.

11. Click **Add Scopes** to confirm.

12. Click **Save**.

### See the Client ID and Client Secret of a Connected App

After you create a Connected App, it shows in the **Connected Apps** section of Access Management,
where you can see the Connected App’s Client ID and Client Secret.

![The Connected Apps section in Access Management](/mulesoft/current/en-us/rpa-home/_images/share-assets-connected-app-credentials.png)

Click either **Copy ID** or **Copy Secret** to copy the corresponding value to the clipboard for
further use.

## See Also

- [Create an Anypoint Platform Account](https://docs.mulesoft.com/access-management/managing-your-account#how-to-create-your-account)
