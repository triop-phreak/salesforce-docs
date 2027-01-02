---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f04b6cf231f5ef85589dfdc30dde7b758ee93222126300e10e3bcc167b303f11
title: Connect to Direct Send APIs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mc-core/guide/mc-connect-apis/mc-connect-apis-direct-send.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-connect-apis-direct-send.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 06c3a654fd54ca7794b4f074859de67b40873fba55098a921732aeba67e64204
products:
  - Marketing Cloud Next
---
# Connect to Direct Send APIs

To [send transactional messages through Direct Send API](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/mc-manage-transactional-messages/mc-manage-transactions-messages-direct-send.md), authenticate with an OAuth Bearer token that has the `sfap_api` scope. The same token works for every channel: email, SMS, WhatsApp, RCS, and push. To get the token, create an external client app and run an OAuth flow.

**important:** Direct Send APIs don't accept a token from a normal user login. The token must come from an external client app that grants the `sfap_api` scope.

## Prerequisites

- Access to Setup in your org, with permission to create external client apps. If you don't have this access, ask your Salesforce admin to create the app and share its consumer key and secret with you.
- An active user to set as the app's Run As user. The user needs API access and permission to create send definitions.

## Step 1: Create an External Client App

Create an external client app in Setup and configure its OAuth settings. The app generates the OAuth credentials that your application uses to request access tokens. Direct Send APIs require the `sfap_api` scope.

1. In Setup, in the Quick Find box, search for and select **External Client App Manager**.
2. Click **New External Client App**.
3. Enter an **External Client App Name** and a **Contact Email**. Leave **Distribution State** set to **Local**.
4. Under **API (Enable OAuth Settings)**, select **Enable OAuth**.
5. For **Callback URL**, enter an HTTPS URL, such as `https://login.salesforce.com/services/oauth2/callback`. The callback URL must use HTTPS.
6. Under **OAuth Scopes**, add these scopes to **Selected OAuth Scopes**.

   - **Access the Salesforce API Platform (sfap_api)**
   - **Manage user data via APIs (api)**
   - **Perform requests at any time (refresh_token, offline_access)**

   The `sfap_api` scope adds `https://api.salesforce.com` to the token's audience, which lets the Salesforce API gateway accept the call. Keep the list of scopes as short as possible. An app that requests too many scopes returns `invalid_request: too many scopes requested` when you request a token.

7. Under **Flow Enablement**, select **Enable Client Credentials Flow**, and then click **OK** to confirm.
8. Click **Create**.

## Step 2: Copy the Consumer Key and Secret

1. On the detail page for the external client app, click the **Settings** tab, and then expand **OAuth Settings**.
2. Click **Consumer Key and Secret**. The values open in a new tab.
3. Copy the **Consumer Key** and **Consumer Secret**. Store the secret in an environment variable or a secrets manager, never in code that you commit.

## Step 3: Set the Run As User and IP Policy

Enable the client credentials flow in two places: in the OAuth settings from step 1 and in the app's policies. The policies also set the Run As user.

1. On the detail page for the external client app, click the **Policies** tab, and then click **Edit**.
2. Under **OAuth Flows and External Client App Enhancements**, select **Enable Client Credentials Flow**.
3. For **Run As (Username)**, enter the username of an active user who has API access.

   The Run As user's permissions apply to every call that you make with the token. To create send definitions, this user also needs permission to create them.

4. To test from your local computer, under **App Authorization**, for **IP Relaxation**, select **Relax IP restrictions**.
5. Click **Save**.

Relaxing IP restrictions widens where the app's credentials can be used. Before you go to production, restrict the app to your server's IP addresses. Your Salesforce admin decides which IP policy applies to the integration.

## Step 4: Request a Token

For server-to-server integrations, use the client credentials flow. Post the consumer key and secret to your org's token endpoint on your My Domain host, such as `mycompany.my.salesforce.com`. Don't use the `lightning.force.com` address.

```bash
curl -X POST "https://YOUR_DOMAIN.my.salesforce.com/services/oauth2/token" \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "grant_type=client_credentials" \
  -d "client_id=YOUR_CONSUMER_KEY" \
  -d "client_secret=YOUR_CONSUMER_SECRET"
```

Replace the placeholders with your own values.

- `YOUR_DOMAIN`: Your org's My Domain name.
- `YOUR_CONSUMER_KEY`: The consumer key from step 2.
- `YOUR_CONSUMER_SECRET`: The consumer secret from step 2.

**important:** Don't send a `scope` parameter. With the client credentials flow, scopes come from the app's configuration. A request that includes `scope` returns `invalid_request: scope parameter not supported`.

The response contains an `access_token` property.

```json
{
  "access_token": "YOUR_ACCESS_TOKEN",
  "instance_url": "https://YOUR_DOMAIN.my.salesforce.com",
  "token_type": "Bearer",
  "issued_at": "..."
}
```

The client credentials flow doesn't return a refresh token. When a call returns `401`, request a new token. Reuse a token until it expires instead of requesting a new one for every send.

For interactive apps where users log in with their own credentials, see [Use the Authorization Code Flow for Interactive Apps](#use-the-authorization-code-flow-for-interactive-apps).

## Call the API with the Token

Pass the token in the `Authorization` header. Create send definitions on your My Domain host and send messages to `api.salesforce.com`. This example sends an SMS. Replace `YOUR_SEND_DEFINITION_ID` with the ID that you get when you [create a send definition](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/mc-manage-transactional-messages/mc-manage-transactions-messages-direct-send.md#send-definitions).

```bash
curl -X POST "https://api.salesforce.com/automation/actions360/messaging/sms/v1?sendDefinitionId=YOUR_SEND_DEFINITION_ID" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "to": "+14155550100",
    "individualId": "Individual__dlm/customer-001",
    "attributes": {
      "firstName": "Alice"
    }
  }'
```

A processed call returns `200` with a result object. A `200` response can still include a failed send, so check the `status` value in the result. For the response fields, reason codes, and retry guidance, see [Handle Responses, Errors, and Retries in Direct Send API](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/mc-manage-transactional-messages/mc-direct-send-responses-errors.md).

For a test org, use `https://test.api.salesforce.com/automation/actions360` as the base URL.

## Use the Authorization Code Flow for Interactive Apps

For interactive apps where users log in with their own Salesforce credentials, use the authorization code flow instead of the client credentials flow in step 4. The flow requires a browser, and API calls run with the logged-in user's permissions.

1. Redirect the user to the authorization endpoint.

   ```text
   https://YOUR_DOMAIN.my.salesforce.com/services/oauth2/authorize?response_type=code&client_id=YOUR_CONSUMER_KEY&redirect_uri=YOUR_CALLBACK_URL&scope=api refresh_token sfap_api
   ```

2. Exchange the returned authorization code for tokens.

   ```bash
   curl -X POST "https://YOUR_DOMAIN.my.salesforce.com/services/oauth2/token" \
     -d "grant_type=authorization_code" \
     -d "code=YOUR_AUTH_CODE" \
     -d "client_id=YOUR_CONSUMER_KEY" \
     -d "client_secret=YOUR_CONSUMER_SECRET" \
     -d "redirect_uri=YOUR_CALLBACK_URL"
   ```

   The response contains an `access_token` and a `refresh_token`.

   ```json
   {
     "access_token": "YOUR_ACCESS_TOKEN",
     "refresh_token": "YOUR_REFRESH_TOKEN",
     "instance_url": "https://YOUR_DOMAIN.my.salesforce.com",
     "token_type": "Bearer",
     "scope": "api refresh_token sfap_api"
   }
   ```

3. When the access token expires, use the refresh token to get a new one.

   ```bash
   curl -X POST "https://YOUR_DOMAIN.my.salesforce.com/services/oauth2/token" \
     -d "grant_type=refresh_token" \
     -d "refresh_token=YOUR_REFRESH_TOKEN" \
     -d "client_id=YOUR_CONSUMER_KEY" \
     -d "client_secret=YOUR_CONSUMER_SECRET"
   ```

`YOUR_CALLBACK_URL` is the callback URL from step 1. It must match the app's configuration exactly.

## Troubleshoot Authentication Issues

| Error Message or Condition                          | Cause                                                                                              | Resolution                                                                                                                        |
| --------------------------------------------------- | -------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `invalid_grant: no client credentials user enabled` | The client credentials flow isn't fully set up. Usually, the Run As user is missing.               | Enable the client credentials flow in both places and set a Run As user. See [Step 3](#step-3-set-the-run-as-user-and-ip-policy). |
| `invalid_grant: authentication failure`             | The consumer key or secret is wrong, or the flow isn't configured correctly.                       | Confirm the credentials. For the client credentials flow, confirm that the flow is enabled and that a Run As user is assigned.    |
| `invalid_client: invalid client credentials`        | The consumer secret is wrong.                                                                      | Copy the consumer secret again.                                                                                                   |
| `invalid_client_id: client identifier invalid`      | The consumer key is wrong, or the app doesn't exist in this org.                                   | Copy the consumer key again and confirm that you're calling the right org's My Domain host.                                       |
| `invalid_request: scope parameter not supported`    | The client credentials request included a `scope` parameter.                                       | Remove the `scope` parameter. Scopes come from the app's configuration.                                                           |
| `redirect_uri_mismatch`                             | The `redirect_uri` in an authorization code request doesn't match the app's callback URL.          | Make the values match exactly, including the protocol, host, port, and path.                                                      |
| `INVALID_SESSION_ID` or `401` response              | The token is missing, expired, or invalid.                                                         | Request a new token. For the authorization code flow, use the refresh token.                                                      |
| `403` response                                      | The token is valid but isn't authorized for the call, or the channel isn't available for your org. | Confirm the token's scope. Then ask your Salesforce admin to check the Run As user's access.                                      |
| IP restriction error                                | The app enforces IP restrictions, and your IP address isn't allowed.                               | Relax IP restrictions for testing or ask your admin to add your IP address to the app's trusted IP range.                         |

## See Also

- [Send Transactional Messages Through Direct Send API](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/mc-manage-transactional-messages/mc-manage-transactions-messages-direct-send.md)
- [Handle Responses, Errors, and Retries in Direct Send API](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/mc-manage-transactional-messages/mc-direct-send-responses-errors.md)
- _API Reference_: [Email - Preview and Send (Direct Send API)](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-next-email-direct-send?meta=Summary)
- _API Reference_: [SMS - Send (Direct Send API)](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-next-sms-direct-send?meta=Summary)
- _API Reference_: [WhatsApp - Send (Direct Send API)](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-next-whatsapp-direct-send?meta=Summary)
- _API Reference_: [RCS - Send (Direct Send API)](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-next-rcs-direct-send?meta=Summary)
- _API Reference_: [Mobile Push - Send (Direct Send API)](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-next-push-direct-send?meta=Summary)
