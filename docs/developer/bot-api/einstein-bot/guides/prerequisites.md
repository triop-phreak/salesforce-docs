---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 290210b8f1e57f2baf6b9d2f5569045ce462940dfcb6791a997b23ef6e4f9d0c
title: Get Started with Einstein Bots API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/bot-api/einstein-bot/guides/prerequisites.md
canonical_url: https://developer.salesforce.com/docs/service/einstein-bot-api/guide/prerequisites.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2638d1b093d593a9af304decb4656e3176f83063905dcf82836317dba33d9999
products:
  - Salesforce Platform
---
# Get Started with Einstein Bots API

To access Einstein Bots APIs over a public network, you must set up an external client app in the org that authorizes the service calls to Einstein Bots APIs.

To get started, create an external client app in Salesforce and connect an Einstein bot to the app.

**important:** To learn about the Agentforce Agent API, see the [Agent API Developer Guide](https://developer.salesforce.com/docs/einstein/genai/guide/agent-api.html).

## Prerequisites

You must have Einstein Bots turned on in your org. See [Get Started with Einstein Bots](https://help.salesforce.com/s/articleView?id=service.bots_service_enable.htm&type=5) in Salesforce Help. To build and manage Einstein Bots, you need the Customize Application, Modify Metadata, or Manage Bots user permission.

## Step 1: Create an External Client App

An external client app authenticates and authorizes an inbound external service call. This connection allows the external services to talk to Salesforce APIs over a public network. To learn more, see [External Client Apps](https://help.salesforce.com/s/articleView?id=xcloud.external_client_apps.htm) in Salesforce Help.

To learn more about creating an external client app, see [Create an External Client App](https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm&type=5) in Salesforce Help.

1. From Setup, in the Quick Find box, enter `External Client App Manager`, and then select **External Client App Manager**.
2. Select **New External Client App**.
3. Specify a name and contact email.
4. Select **Enable OAuth** and use these OAuth scopes.

   - **Access bot services (**`chatbot_api`**)**: Required. This scope enables access to the Einstein Bots services.
   - **Manage user data via APIs (**`api`**)**: Required.
   - **Access the Salesforce API Platform (**`sfap_api`**)**: Required.
   - **Perform requests at any time (**`refresh_token`, `offline_access`**)**: Required. This scope permits you to get an OAuth access token.

   **note:** To be available to a bot, an external client app must have the `chatbot_api`, `sfap_api`, and `api` scopes, or the full access scope. An app that has only the `chatbot_api` scope doesn’t appear in the **Connected App** list when you add a connection to a bot.

5. Select **Issue JSON Web Token (JWT)-based access tokens for named users**. See [Configure the External Client App OAuth Settings](https://help.salesforce.com/s/articleView?id=xcloud.configure_external_client_app_oauth_settings.htm&type=5) in Salesforce Help.
6. Create the app.
7. Choose an OAuth flow for the external client app. See [Set Up OAuth Flows](https://help.salesforce.com/s/articleView?id=xcloud.external_client_apps_oauth_flow_config.htm&type=5) in Salesforce Help. We recommend the JWT bearer flow. To use it, follow [Configure a JWT Bearer Flow](https://help.salesforce.com/s/articleView?id=xcloud.configure_oauth_jwt_flow_external_client_apps.htm&type=5). [Username-password flow](https://help.salesforce.com/s/articleView?id=xcloud.remoteaccess_oauth_username_password_flow.htm&type=5) isn’t supported.
8. In External Client App Manager, from the actions list for your external client app, select **Edit Policies**. Under OAuth policies, from the **Permitted Users** dropdown, select **Admin approved users are pre-authorized**, and then save the policies. This policy setting ensures that all valid scopes are included when the access token is issued. Then select the profiles or permission sets that can use the app. See [Preauthorize User App Access Through External Client App Policies](https://help.salesforce.com/s/articleView?id=xcloud.preauth_user_app_access_through_eca.htm&type=5) in Salesforce Help.
9. Retrieve the access token with the auth flow of your choice. You need a valid OAuth access token with proper scopes to access the Einstein Bots API.

## Step 2: Configure an Einstein Bot

Next, connect your bot to the external client app.

1. Create and set up an Einstein Bot using the [Einstein Bots setup instructions](https://help.salesforce.com/s/articleView?id=service.bots_service_create_scratch.htm&type=5). Linking your bot to an existing deployment is optional.
2. In the Connections section of the [Update the Bot Overview Page](https://help.salesforce.com/s/articleView?id=service.bots_service_new_bot.htm&type=5) click **Add** and fill in the fields.
   1. **Connection**: Select **API**.
   2. **Integration Name**: Add a unique name for this bot API and external client app integration, for example, “Einstein Bots Open API”. A maximum of 128 characters is allowed.
   3. **Connected App**: Select the name of the external client app that you created.
      ![Add Connection dialog with the Connection, Integration Name, and Connected App fields](https://developer.salesforce.com/docs/media/bots_connection_add_connection.png)
3. Keep a copy of the runtime base URL and the ForceConfig endpoint. The runtime base URL is the host URL of the Einstein Bots API endpoint. You need those parameters to begin a session using the API, SDK, or connector framework.
   **note:** You can find the runtime base URL only here. You can find the ForceConfig endpoint under **Setup | My Domain** too.
4. Click **Save**.
5. Click **Activate** to activate your bot.

You’ve now established the connection between your Einstein Bot and an external client app.

**See Also**

- [Introducing the Einstein Bots Platform API](https://developer.salesforce.com/blogs/2022/05/introducing-the-einstein-bots-platform-api) Developer's Blog
