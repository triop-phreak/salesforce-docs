---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c62ffe9163bb5563fdbd9e7b132dc359ea0d01d04cb00e1216aabded0cff45a9
title: Set Up the Checkout Management App
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/cma-configure.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/cma-configure.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 98b39d0f4b992e750c925af011ae39f1bd4ba8ae6cf72acce882bf8b2b961466
products:
  - AppExchange
---

# Set Up the Checkout Management App

Use the Checkout Management App (CMA) setup tool to connect your Stripe account and import data into your Salesforce org. Then get familiar with your dashboard and choose when customers and team members receive email notifications from the CMA.

**Audience:** ISV Partners Using the Checkout Management App

## Before You Begin

|User Permissions Needed| |
|-----------------------|--|
|To configure the Checkout Management App:|CMA Admin User|

Watch a Demo: [![Play button](https://developer.salesforce.com/docs/media/play_btn.png)Set Up the Checkout Management App](https://salesforce.vidyard.com/watch/hDaZ79KEQpn797yqDhACB6)

## Steps

1.  Log in to the org where the CMA is installed.

2.  Open the App Launcher, and then click **Checkout Management App**.

3.  Click **Checkout Setup**.

4.  Connect your Stripe account.

    1.  In the Connect Stripe Account section, click **Do It**.

    2.  Click **Get API Key from Stripe**.

        The Stripe dashboard opens in a new tab.

    3.  In the Stripe dashboard, copy your live secret API key.

    4.  In the CMA, paste the key into Live Secret API Key, and then click **Connect Stripe Account**.

5.  Set up data syncing by creating and configuring a site. After you set up data syncing, new Stripe data syncs to your org automatically.

    1.  Click **Set Up Data Syncing**.

    2.  Click **Register a Force.com Domain**, and then follow the setup instructions in the CMA.

    3.  Click **Create a Force.com Site**, and then follow the setup instructions in the CMA.

    4.  Click **Configure Site Access**, and then follow the setup instructions in the CMA.

    5.  Click **Connect the Site to Stripe**, and then follow the setup instructions in the CMA.

6.  Import your Stripe data. If you haven’t sold an offering using AgentExchange Checkout before, you don’t have any Stripe data, so you can skip this step.

    1.  Click **Import Existing Data**.

    2.  Click **Import Data**.

        Importing Stripe data can take a while depending on how much data you have. Don’t use CMA reports or dashboards while data is being imported.

    3.  After the import finishes, close the dialog to return to the setup wizard.

7.  Configure email notifications.

    **tip:** Before you enable a notification, review the default content we provide. That way, you know exactly what customers and team members receive, and you can tailor it to reflect your company’s identity.

    1.  In the Configure Notification Settings section, click **Do It**.

    2.  Enable customer notifications as desired.

    3.  To add the email addresses of team members, click **View/Edit**, and then click **Save**.

    4.  Enable partner notifications as desired.

    5.  Go back to the setup wizard.

8.  Say hello to your dashboard.

    1.  In the Meet Your Dashboard section, click **Do It**.

    2.  View the dashboards we’ve created for you, or go to Trailhead to learn how to customize dashboards.


## Next Steps

You’re all set! To update configuration details later, return to Checkout Setup.

**See Also**  


-   [Sample Checkout Management App Customizations](https://developer.salesforce.com/docs/platform/isvforce/guide/cma-example-customizations.md)

