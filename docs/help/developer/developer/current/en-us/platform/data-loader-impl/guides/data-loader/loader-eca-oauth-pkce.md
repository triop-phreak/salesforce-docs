---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 666148cae1c3c0cf27139a3ce180e97a83061599f76e7dec6b25c7e7902d40d6
title: Create a Secure Connection with an External Client App
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/data-loader-impl/guides/data-loader/loader-eca-oauth-pkce.md
canonical_url: https://developer.salesforce.com/docs/platform/data-loader-impl/guide/loader-eca-oauth-pkce.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 761a6b3f9a49a3c38d4e3bf1144fa6e7904d383ba3b55ba632bbebef443ff307
products:
  - Salesforce Platform
---

# Create a Secure Connection with an External Client App

Use a Salesforce external client app to create a secure connection from Data Loader to your Salesforce org.

## Before You Begin

These instructions are for Data Loader version 64.0.2 or later.

Before configuring Data Loader, create an external client app with OAuth enabled. See [Configure the External Client OAuth Settings](https://help.salesforce.com/s/articleView?id=xcloud.configure_external_client_app_oauth_settings.htm).

Configure the app with these settings:

-   Use the callback URL `http://localhost:7171/OauthRedirect`. If you choose a different port number, be sure to note it.
-   Select **Require Proof Key for Code Exchange (PKCE) extension for Supported Authorization Flows** to require Proof Key for Code Exchange.
-   Deselect **Require secret for Web Server Flow** to avoid storing the Consumer Secret in Data Loader.
-   For OAuth scopes, select **Perform requests at any time (refresh_token, offline_access)** and **Manage user data via APIs (api)**.

After you create the client app, use it to get the information you need to configure Data Loader.

1.  From Setup, in the Quick Find box, enter `external client`, and then select **External Client App Manager**.

2.  Select the external client app you created, then select the **Settings** tab.

3.  In the OAuth Settings section, click **Consumer Key and Secret**.

    This opens the Consumer Details page.

4.  In Data Loader, select **Settings** | **Settings**.

5.  In **Authentication host domain URL for Production**, enter your org's base URL.

    The base My Domain URL has the format `https://mycompany.my.salesforce.com`. For a sandbox org, enter the sandbox URL in **Authentication host domain URL for Sandbox**.

6.  In the Consumer Details page, copy the **Consumer Key**.


    -   Paste it into **External Client App Consumer Key (Production)** for a production org.
    -   Paste it into **External Client App Consumer Key (Sandbox)** for a sandbox org.
    Leave the **External Client App Consumer Secret** fields empty.

7.  If you specified a port other than 7171 for the external client app's callback URL, enter that port number in **OAuth PKCE callback port**.

8.  Click **OK**.

    Data Loader can now use OAuth 2.0 Web Server Flow to authenticate when logging into a Salesforce org.

9.  From Setup, in the Quick Find box, enter `OAuth` and select **Connected Apps OAuth Usage** to view a list of apps with OAuth access.

10. Click **Block** to block the Dataloader Partner and Dataloader Bulk connected apps.


