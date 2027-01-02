---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 423b4d8f67bf466042b18cbbeafb247687189e4993b3a1b334a2f03fa8cf82a7
title: Agentforce Testing API Authentication
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce/guides/agentforce/testing-api/testing-api-auth.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce/guide/testing-api-auth.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 670404a15dc243d3232eca42cd10eca2ab02458fcdb8ea24cef366519ca24403
products:
  - Agentforce
---
# Agentforce Testing API Authentication

Calls to the Testing API Connect API resources need an access token. To get one, create an external client app in your org, copy its consumer key and secret, and request a token.

Do this setup once per org. The same app and token work for Agentforce Testing API (turn-level and conversational tests) and for the legacy Testing API.

## Prerequisites

To call Testing API endpoints in Connect API, you need an org with Agentforce enabled and at least one active agent. You also need to create an external client app and a token.

### User Permissions

The user that runs the tests needs these permissions. For the client credentials flow, that's the user you specify in the **Run As** field when you create the app.

- **AI Testing User** (`AITestingUser`)
- **AI Workbench User** (`AIWorkbenchUser`), which AI Testing User requires

To grant them, create a permission set that includes both user permissions and assign it to the user. To create and assign a permission set, see [Create a Permission Set](https://help.salesforce.com/s/articleView?id=platform.perm_sets_create.htm&type=5) and [Assign Permission Sets to a Single User](https://help.salesforce.com/s/articleView?id=platform.perm_sets_assigning.htm&type=5) in Salesforce Help.

## Create a Salesforce App

To securely use Connect API endpoints for Testing API, you must create an [External Client App (ECA)](https://help.salesforce.com/s/articleView?id=xcloud.external_client_apps.htm&type=5) or a [Connected App](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_overview.htm&type=5).

Create an external client app with OAuth and JWT enabled. Use these instructions to get set up: [Create a Local External Client App](https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm&type=5)

When creating the app, include these settings.

1. Use these OAuth Scopes:

   - **Access Connect REST API Resources (chatter_api)**
   - **Manage user data via APIs (api)**
   - **Manage user data via Web browsers (web)**
   - **Perform requests at any time (refresh_token, offline_access)**

   ![OAuth scopes settings](https://developer.salesforce.com/media/testing-eca-oauth.png)

2. In **OAuth Settings**, select these additional settings:

   - **Enable Client Credentials Flow**
   - **Issue JSON Web Token (JWT)-based access tokens for named users**

   ![OAuth flow and security settings](https://developer.salesforce.com/media/testing-eca-oauth-flow.png '{"class": "image-md"}')

   - For more information on OAuth settings and security, see [Configure the External Client App OAuth Settings](https://help.salesforce.com/s/articleView?id=xcloud.configure_external_client_app_oauth_settings.htm&language=en_US&type=5).

3. After creating the app, ensure that the API caller has the correct client credentials and that the client can issue JWT-based access tokens.

   - Click the **Policies** tab for the app, and then click **Edit**.
   - Select the **Enable Client Credentials Flow** checkbox.
   - Specify the client user in the **Run As** field.
   - Select the **Issue JSON Web Token (JWT)-based access tokens** checkbox. By default, this token expires in 30 minutes. You can change this value to less than 30 minutes.

**important:** **Enable Client Credentials Flow** appears in two places: in the app's **OAuth Settings** (step 2) and on its **Policies** tab (step 3). Select it in both. If you select it in only one, the token request fails with `client credentials flow not enabled`.

## Obtain Credentials

To create a token, you need the consumer key and the consumer secret from your ECA.

1. From Setup, find and select **External Client Apps**.
2. Select your app and click the **Settings** tab.
3. Expand the **OAuth Settings** section.
4. Click the **Consumer Key and Consumer Secret** button, and copy your secrets. You need these values to mint this token.

   **important:** Store your consumer secret in a secure location.

5. From Setup, in the Quick Find box, enter `My Domain`, and then select **My Domain**.
6. Copy the value shown in the **Current My Domain URL** field.
7. Request a JWT from Salesforce using a POST request, specifying the values for your consumer key, consumer secret, and domain name.

## Create a Token

All calls to Testing API require a token. Create a token by using the consumer key, the consumer secret, and your domain name.

```bash
curl -X POST https://{MY_DOMAIN_URL}/services/oauth2/token
-d 'grant_type=client_credentials'
-d 'client_id={CONSUMER_KEY}'
-d 'client_secret={CONSUMER_SECRET}'
```

- `MY_DOMAIN_URL`: Get the domain from Setup by searching for **My Domain**. Copy the value shown in the **Current My Domain URL** field.
- `CONSUMER_KEY`, `CONSUMER_SECRET`: Get the consumer key and secret by following the instructions in [Obtain Credentials](#obtain-credentials).

The previous cURL request returns a JSON payload similar to this response.

```json
{
  "access_token": "eyJ0bmsiOiJ...(shortened)",
  "signature": "Zzf2V4jNqOtyYIeotqXNRfKRMmLsFvRwQda+fdgpmH8=",
  "token_format": "jwt",
  "scope": "chatter_api api",
  "instance_url": "https://instance_name.my.salesforce.com",
  "id": "https://login.test1.pc-rnd.salesforce.com/id/00DSG00000KcODt2AN/005SG00000GiUcHYAV",
  "token_type": "Bearer",
  "issued_at": "1737590384852"
}
```

Copy the access token specified in the `access_token` property. This token is required when you make requests to the API. Send it as a bearer token in the `Authorization` header.

## Next Steps

- To run turn-level tests, see [Run Tests with Agentforce Testing Connect API](https://developer.salesforce.com/docs/ai/agentforce/guide/testing-api-agentforce-connect.md).
- To run conversational and voice tests, see [Run Conversational and Voice Tests in Connect API](https://developer.salesforce.com/docs/ai/agentforce/guide/testing-api-conversational.md).
- To run legacy tests, see [Run Tests in Connect API](https://developer.salesforce.com/docs/ai/agentforce/guide/testing-api-connect.md).

## See Also

- [Get Started with Agentforce Testing API](https://developer.salesforce.com/docs/ai/agentforce/guide/testing-api-agentforce-get-started.md)
- [Agentforce Testing Center Resources](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-agentforce#tag/Agentforce-Testing-Center-Resources) in the Connect REST API Reference
