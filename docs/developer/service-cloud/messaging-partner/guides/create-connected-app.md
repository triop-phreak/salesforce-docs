---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2938133abe3410736a508a64b457a45f2a74811a5c6a4e640f424187e6cde309
title: Create the Interaction Service OAuth App
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/messaging-partner/guides/create-connected-app.md
canonical_url: https://developer.salesforce.com/docs/service/messaging-partner/guide/create-connected-app.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 468f63c64d99c8a42e1c634a73d8724d09f12068a7da8c911ca74d31e9ff1faa
products:
  - Digital Engagement
---
# Create the Interaction Service OAuth App

To integrate a third-party channel with Salesforce using the Salesforce Interaction Service API, create an OAuth-enabled Interaction Service external client app (ECA) or connected app.

**tip:** If you are self-implementing Bring Your Own Channel for Messaging based on [Create Your Own Integration](https://developer.salesforce.com/docs/service/messaging-partner/guide/create-your-own-integration.md) instructions, follow instructions in the _Configure an External Client App for OAuth Integration_ section of this [Salesforce help article](https://help.salesforce.com/s/articleView?id=service.partner_messaging_install.htm). Instructions on this page are for Messaging partners creating integrations to share on AgentExchange (formerly AppExchange).

By default, the Messaging partner creates and manages the ECA or connected app for the Interaction Service integration and includes it in a managed package. If your Messaging system architecture requires admins to create and manage the ECA or connected app during Bring Your Own Channel for Messaging setup instead, set the `connectedAppType` field in the [Conversation Channel Definition](https://developer.salesforce.com/docs/service/messaging-partner/guide/create-conversationchanneldefinition-record.md) to `Customer`, don’t include an ECA or connected app in your managed package, and notify your customers to follow the _Configure an External Client App for OAuth Integration_ instructions in the [Salesforce Help](https://help.salesforce.com/s/articleView?id=service.partner_messaging_install.htm) instead.

**note:** Salesforce recommends using an external client app for Interaction Service authentication instead of a connected app. Starting in Spring ’26, customers can’t create a connected app unless they request the ability to create connected apps from Salesforce Support. To migrate a preexisting connected app, see [Create an External Client App from a Connected App](https://help.salesforce.com/s/articleView?id=xcloud.migrate_connected_app_to_external_client_app.htm). While ECAs are recommended for improved security and ease of packaging, connected apps will continue to work in Spring
’26 and later. See this [Knowledge Article](https://help.salesforce.com/s/articleView?id=005228017&type=1) for more information.

## Create an External Client App for OAuth

Set up an external client app (ECA) to provide authentication for the integration between your Messaging or CCaaS platform and Salesforce Interaction Service API.

1. If you don’t have a self-signed certificate, follow the steps to [Create a Private Key and Self-Signed Digital Certificate](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_auth_key_and_cert.htm). Make sure you have the certificate saved in your system. You upload the file when you create the ECA.
2. [Create an external client app](https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm).
   1. In the External Client App Name field, enter a unique name for the external client app in the format `{prefix} {externalClientAppName}`, for example, `Partner1 ExternalClientApp1`. The `{prefix}` can be a partner name. The `{externalClientAppName}` is the name you want to give the external client app. Remember the prefix because it's used for the `developerName` when you create the ConversationChannelDefinition record.  
      The name you enter automatically appears in the API Name field in the format `{prefix}_{externalClientAppName}`. Don’t change the API Name.
   2. In the Contact Email field, enter the email address of the person to notify about the external client app, such as when a Salesforce administrator views the consumer key for JWT generation. This can be your email address.
   3. Determine the distribution state.
      1. To develop an external client app for your local org, set the Distribution State to **Local**.
      2. To develop an external client app for packaging and distribution, set the Distribution State to **Packaged**.
3. In the OAuth Settings area of the page, select **Enable OAuth**.  
   The OAuth Settings area expands and the OAuth settings fields are visible.
4. Add a callback URL (endpoint), which is the same as the OAuth redirect URI. We recommend you use `https://login.salesforce.com` to start with.
5. Add the OAuth scope: **Access Interaction API resources (interaction_api)**.
6. In the Flow Enablement section, select **Enable JWT Bearer Flow**.
7. Upload your self-signed certificate.
8. To create the ECA, click **Create**.
9. In your external client app’s Policies tab, click **Edit**.
10. Under OAuth policies, from the **Permitted Users** dropdown, select **Admin approved users are pre-authorized**. If you see a warning message, click **OK**.
11. Under App Policies, add the **System Administrator** profile.
12. Save your changes.

## Create a Connected App for OAuth

Starting in Spring ’26, we recommend [creating an external client app (ECA)](#create-an-external-client-app-for-oauth) to provide authentication for the integration between your platform and Salesforce instead of creating a connected app.

If you choose to create a connected app, before you begin, contact Salesforce Support to request the ability to create connected apps.

1. Make sure you have the public key saved in your system. You must upload the file when you create the connected app. If you don’t have a self-signed certificate, see [Create a Private Key and Self-Signed Digital Certificate](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_auth_key_and_cert.htm).
2. From Setup, in the Quick Find box, enter `External Client Apps`, and then select **Settings**.
3. Under Connected Apps, click **New Connected App**.
4. In the Connected App Name field, enter a unique name for the connected app in the format `{prefix} {connectedAppName}`, for example, `Partner1 ConnectedApp1`. The `{prefix}` can be a partner name. The `{connectedAppName}` is the name you want to give the connected app.
   Remember the prefix because it's used for the `developerName` when you create the ConversationChannelDefinition record.

   The name you enter automatically appears in the API Name field in the format `{prefix}_{connectedAppName}`. Don’t change the API Name.

5. In the **Contact Email** field, enter the email address of the person to notify about the connected app, such as when a Salesforce administrator views the consumer key of the connected app. This can be your email address.
6. Select the **Enable OAuth Settings** checkbox, and configure these settings:
   1. Add a callback URL (endpoint), which is the same as the OAuth redirect URI. We recommend you use `https://login.salesforce.com` to start with.
   2. Select **Use digital signatures**, then click **Choose File** and select the public key file in your system to upload it.
   3. Add the OAuth scopes:
      - **Access Interaction API resources** (`interaction_api`)
      - **Perform Requests at any time** (`refresh_token`, `offline_access`)
7. Save your changes, then click **Continue**.
8. From Setup, in the Quick Find box, enter `Manage Connected Apps`, and then select **Manage Connected Apps**.
9. Click the name of the connected app you created.
10. To open the Connected App Edit page, click **Edit Policies**.
11. In the OAuth Policies section, set **Permitted Users** to **Admin approved users are pre-authorized**. If you see a warning message, click **OK**.
12. Save your changes.
13. To open the Application Profile Assignment page, click **Manage Profiles**.
14. Select **System Administrator**.
15. Save your changes.

**See Also**

- _Salesforce Help:_ [Comparison of Connected Apps and External Client Apps Features](https://help.salesforce.com/s/articleView?id=xcloud.connected_apps_and_external_client_apps_features.htm)
- _Salesforce Help:_ [Create a Local External Client App](https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm)
- _Salesforce Help:_ [Configure the External Client App OAuth Settings](https://help.salesforce.com/s/articleView?id=xcloud.configure_external_client_app_oauth_settings.htm)
- _Salesforce Help_: [Configure Basic Connected App Settings](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_create_basics.htm)
- _Salesforce Help_: [Enable OAuth Settings for API Integration](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_create_api_integration.htm)

