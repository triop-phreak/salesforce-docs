---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5a0f79f8af8582271c8b75e99fa573858c04e952b1bb4aadb78bfd4872525257
title: Set Up and Manage Authentication with External Client Apps
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/guides/sdk-setup-tn-auth.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/guide/sdk-setup-tn-auth.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dbabf4edb819b8494c0ecc4afed950bcc535cc32f0d3cb5bbc7e6a3b762b493f
products:
  - Tableau Next
---
# Set Up and Manage Authentication with External Client Apps

External client apps are packageable frameworks to enable a third-party app to integrate with Salesforce using APIs and security protocols. External client apps provide single sign-on (SSO) and use OAuth protocols to authorize third-party apps. Third-party apps integrated with Salesforce can run on the customer success platform and other platforms, devices, or SaaS subscriptions.

For more information on ECAs, including how to configure them in your organization, see [External Client Apps](https://help.salesforce.com/s/articleView?id=sf.external_client_apps.htm).

---

| **User Permissions Needed**     |                                   |
| ------------------------------- | --------------------------------- |
| To manage External Client Apps: | Tableau Next Admin permission set |

---

## Set Up the External Client App

1. To create an ECA for your web app, in Salesforce, use the App Launcher to find and select **Tableau Next**.
2. In the Tableau Next app, click **Administration**.
3. Click **External Client App**.

   ![External client app management in Tableau Next Administration](https://developer.salesforce.com/docs/media/sdk/embedded_tn_admin_upd_v2.png '{"class": "image-lg"}')

4. To create a new external client app, click **New**.

   ![The create external client app window](https://developer.salesforce.com/docs/media/sdk/embedded_tn_new_eca_upd_v2.png '{"class": "image-md"}')

5. Enter the name for the ECA to show in the External Client App Manager.
6. Enter the contact email for Salesforce to use in case we want to contact you or your support team.
7. Enter one or more **Callback URL** values. A callback URL is the app URL where you’re embedding the code and can accept the authentication returned from the
   Salesforce ECA. An example of a callback URL is `https://mydomain.com`.
8. For OAuth Flow Enablement, the required flow for embedding is **Web Server Flow**.
   For more information, see [OAuth 2.0 Web Server Flow for Web App Integration](https://help.salesforce.com/s/articleView?id=xcloud.remoteaccess_oauth_web_server_flow.htm).
9. To use a code challenge in your OAuth flow, enable **Require Proof Key for Code Exchange (PKCE)**.
   Using PKCE is recommended for the web server flow, only enable this setting to require a code challenge in your authorization flow. For more information on using and generating a proof key, see the
   [Proof Key for Code Exchange (PKCE) Extension](https://help.salesforce.com/s/articleView?id=xcloud.remoteaccess_pkce.htm) in Salesforce Help.
10. For OAuth Scopes, use the default values of **Manage user data via APIs (api)**, **Access Lightning applications (lightning)**, **Manage user data via Web browsers (web)**, **Perform requests at any time (refresh_token, offline_access)**.
11. Click **Create**.

Before leaving this page, click **View Secret** to copy and save the values. You need the consumer key value for the `client_id` and the consumer secret value for the `client_secret`.

Your ECA is also available in Salesforce Setup. To view it on Setup, from the ECA details page, click **View Details in Setup**.

To use other OAuth enablement flows, see [Configure Advanced Authentication Flows](https://developer.salesforce.com/docs/analytics/sdk/guide/sdk-setup-auth-extended.md).

## Manage the External Client App

After you've created your ECA, you can use the Tableau Next Administration page to update your ECA settings, or enable or disable it.

![The external client app details](https://developer.salesforce.com/docs/media/sdk/embedded_tn_edit_eca_v2.png '{"class": "image-lg"}')

To make edits to the ECA details, click **Edit**. You can update your callback URLs, OAuth scopes, OAuth flow enablement, and security settings. You can view the
consumer key and secret or generate a new consumer secret.

**important:** When you generate a new consumer secret, the old one is invalidated. You must update all implementations using the secret value with the new value. The code you have
in your web app to generate the access token needs the new consumer value.

You can disable or enable your ECA as needed. When the ECA is disabled, any web app using the consumer key and secret values from the ECA can't authenticate to the Salesforce org. If you enable the ECA, the authentication flow is valid for your web app.

---

[Next - Setup Salesforce Settings for Tableau Next Embedding](https://developer.salesforce.com/docs/analytics/sdk/guide/sdk-setup-settings.md)
