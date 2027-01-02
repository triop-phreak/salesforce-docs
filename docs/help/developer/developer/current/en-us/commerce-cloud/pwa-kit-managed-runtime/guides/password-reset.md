---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 058f1180a7d6470e0f87ba086fba08bf395de25a1534780de4b3caee5fb3d00e
title: Implement Password Reset
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/pwa-kit-managed-runtime/guides/password-reset.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/password-reset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8413fe3b7943740a578d5d39eb07d5f1669fc86f338d0c325ff263bdca9f7220
products:
  - B2C Commerce
---
# Implement Password Reset

PWA Kit provides the option to use password reset for shoppers. With password reset, if shoppers forget their password, they can use a verification code or a link in an email or text to regain access to their account by creating a new password. Include this feature in your [Progressive Web App (PWA) Kit](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/pwa-developer-workflow.html) site for a better shopper experience.

Our [demo site](https://pwa-kit.mobify-storefront.com/) shows the default implementation of password reset.

To enable and configure password reset for your PWA Kit site, follow the steps in this guide. Throughout this guide we use an example storefront with the URL: `https://www.example.com`. Replace `example.com` with your domain name.

**note:** Password reset isn't supported in [hybrid storefronts](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/hybrid-implementation.html).

## Prerequisites

- To use password reset, build your site using Composable Storefront and [Retail React App](https://github.com/SalesforceCommerceCloud/pwa-kit/blob/develop/packages/template-retail-react-app/README.md) version 6.0 or later.

**note:** Shoppers must log into your site with their username and password at least once before they can use password reset.

## Configure Password Reset

To configure password reset in your PWA Kit project, update `config/default.js` and set the configuration options.

These configuration options are available for password reset.

- `mode`: The password reset mode determines the method used to deliver the password reset link to the shopper. Valid values include `'email'` and `'callback'`.
- `callbackURI`: Only required in callback mode. The callback URI that SLAS makes an HTTP POST request to when mode is set to `'callback'`. The POST request includes the shoppers contact information and a time-based one-time password (TOTP) that can be used to authenticate the shopper. This can be an absolute URL, including third-party URIs, or a relative path set up by the developer. See more details in [Password Reset with Callback URI](https://developer.salesforce.com/docs/commerce/commerce-api/guide/slas-password-reset.html).
- `landingPath`: The landing path is the path the shopper is redirected to change their password.

This example shows a configuration for password reset with email mode.

```
module.exports = {
    app: {
       login: {
            // Configure reset password with email mode.
            resetPassword: {
                mode: 'email',
                landingPath: '/reset-password-landing',
            },

            // More code here...
```

This example shows a configuration for password reset with callback mode.

```
module.exports = {
    app: {
       login: {
            // Configure reset password with an absolute callback URL.
            resetPassword: {
                mode: 'callback',
                callbackURI: RESET_PASSWORD_CALLBACK_URI || 'https://example.com/reset-password-callback'
                landingPath: '/reset-password-landing',
            }

            // More code here...
```

These configuration modes are available for password reset.

- [Configure Email Mode](#configure-email-mode)
- [Configure Callback Mode](#configure-callback-mode)

## Configure Email Mode

With email mode, you use the SLAS native email service for sending a link to shoppers that they use to reset their password.

To configure email mode:

1. [Configure SLAS](https://developer.salesforce.com/docs/commerce/commerce-api/guide/slas-password-reset-email.html)
2. [Complete the Email Mode Configuration in Your PWA Kit Project](#complete-the-email-mode-configuration-in-your-pwa-kit-project)

### Complete the Email Mode Configuration in Your PWA Kit Project

If you haven’t already done so, complete the [prerequisites](#prerequisites). After setting up the prerequisites, configure password reset with email mode in `config/default.js` as shown in this example.

```
module.exports = {
    app: {
        login: {

            // Configure reset password with email mode.
            resetPassword: {
                mode: 'email',
                landingPath: '/reset-password-landing',
            },

            // More code here...
```

## Configure Callback Mode

With callback mode, you specify a callback URI to use an external email or SMS service provider for sending the verification code or link to the shopper.

To set up callback mode:

1. [Configure the Callback URL](#1-configure-the-callback-url)
2. [Allowlist the Callback URL](#2-allowlist-the-callback-url)
3. [Complete the Callback Mode Configuration in Your PWA Kit Project](#3-complete-the-callback-mode-configuration-in-your-pwa-kit-project)

**note:** Unlike the Redirect URL field, the Callback URL field doesn’t support wildcards. Always include the full URL for a callback, including the protocol.

### 1. Configure the Callback URL

Provide a callback URL to SLAS. That way, SLAS can send that URL all the information your site needs to create a token (verification code or a link in an email or text) for a shopper. For more background information, see [Password Reset with Callback URI](https://developer.salesforce.com/docs/commerce/commerce-api/guide/slas-password-reset.html).

SLAS makes an HTTP POST request to the callback URL to forward the shopper's credentials to a destination of your choosing, typically an email or marketing service provider. By default, PWA Kit generates a secure link and uses Salesforce Agentforce Marketing to forward the link in an email. To customize this functionality, describe the mechanism that you want to use to ensure that shoppers get the eight-digit token generated by SLAS.

These are three possible options for describing the mechanism to provide a callback URL to SLAS. They're described in detail below.

<style>
ul.no-bullets {
    list-style-type: none;
}
</style>

<ul class="no-bullets">
  <li>a. Option 1: Use an External Callback URL</li>
 <li>b. Option 2: Use a Agentforce Marketing Integration</li>
 <li>c. Option 3: Use a Custom POST Endpoint in Your PWA Kit Project</li>
</ul>

#### a. Option 1: Use an External Callback URL

- Provide any publicly accessible external callback URL that can process the token delivery using the shopper’s email.

  Examples of this callback URL are a B2C Commerce instance, a Managed Runtime environment, or your own server.

- [Configure a SLAS Client](https://developer.salesforce.com/docs/commerce/commerce-api/guide/authorization-for-shopper-apis.html#create-a-slas-client). In the Callback URL field, enter your publicly accessible callback URL.

#### b. Option 2: Use a Agentforce Marketing Integration

If you have a Agentforce Marketing license you can send the token in an email or text (depending on your contract terms). This is the default implementation included in PWA Kit.

**Prerequisites**

For all prerequisites and steps that apply to using a Agentforce Marketing integration, see [Create a Transactional Send Journey](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_create_transactional_journey.htm&type=5).

**Configure Your Integration**

To get the Agentforce Marketing configuration values below, see [Create an OAuth 2.0 API Integration](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/create-integration-enhanced.html).

- Set these environment variables in Managed Runtime.
  - `MARKETING_CLOUD_CLIENT_ID` to your Agentforce Marketing client ID
  - `MARKETING_CLOUD_CLIENT_SECRET` to your Agentforce Marketing client secret
  - `MARKETING_CLOUD_SUBDOMAIN` to your Agentforce Marketing subdomain
  - `MARKETING_CLOUD_RESET_PASSWORD_TEMPLATE` to the unique Event Definition Key for the [Transactional API Event](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_create_transactional_journey.htm&type=5) attached to the email template that you stored in Agentforce Marketing.
    See [Environment Variables](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/environment-variables.html).
- Configure the full callback URL in your SLAS Client. For example, `https://example.com/reset-password-callback`. See [Configure a SLAS Client](https://developer.salesforce.com/docs/commerce/commerce-api/guide/authorization-for-shopper-apis.html#create-a-slas-client).

If you want to customize the callback path from `/reset-password-callback`, also update it in `ssr.js` where the POST endpoint is set up. See option c. Use a Custom POST Endpoint in Your PWA Kit Project below.

#### c. Option 3: Use a Custom POST Endpoint in Your PWA Kit Project

- Configure a custom POST endpoint in `app/ssr.js` to handle token delivery using your chosen option: email or text. See this Agentforce Marketing implementation in `app/ssr.js` as an example.

```jsx
// Define a POST route for the '/reset-password-callback' endpoint.
app.post(/reset-password-callback, (req, res) => {
        const slasCallbackToken = req.headers['x-slas-callback-token']
        validateSlasCallbackToken(slasCallbackToken).then(() => {
            sendMagicLinkEmail(
                req,
                res,
                RESET_PASSWORD_LANDING_PATH,
                process.env.MARKETING_CLOUD_RESET_PASSWORD_TEMPLATE
            )
        })
    })
```

- [Configure a SLAS Client](https://developer.salesforce.com/docs/commerce/commerce-api/guide/authorization-for-shopper-apis.html#create-a-slas-client). In the Callback URL field, enter the callback URL that you set up in your custom POST endpoint.

### 2. Allowlist the Callback URL

For any of the three callback URL options, ensure that the callback URL that you configured is allowlisted in the `Callback URL` field of the SLAS client that you’re using. To do so:

- **Access SLAS Admin UI:** Log in to your Salesforce B2C Commerce instance and go to the SLAS Admin section.
- **Create or edit a client:** Select your SLAS client where you want to manage callback URLs.
- **Add allowed URLs:** In the client configuration, provide a list of the valid callback URLs for your site.

### 3. Complete the Callback Mode Configuration in Your PWA Kit Project

**a. Update `config/default.js`**

In your PWA Kit project, use the callback URL that you set up as part of the prerequisites to update `config/default.js` as follows.

```jsx
module.exports = {
    app: {
        login: {

            // Enable password reset with an absolute callback URL.
            resetPassword: {
                mode: 'callback',
                callbackURI: RESET_PASSWORD_CALLBACK_URI || 'https://example.com/reset-password-callback'
            }

            // More code here...
```

This example shows how to enable passwordless login with a relative callback URL.

```jsx
module.exports = {
    app: {
        login: {
            // Enable password reset with a relative callback URL.
            // This example callback URL uses the default Agentforce Marketing implementation.
            // You can customize the behavior of this callback URL endpoint in ssr.js.
            resetPassword: {
                mode: 'callback',
                callbackURI: RESET_PASSWORD_CALLBACK_URI || '/reset-password-callback'

            // More code here...
```

**b. (Optional) Use an Environment Variable to Set the Callback URL**

**note:** The value of the environment variable for password reset overrides any value that you added in `config/default.js`.

Use this environment variable to set the callback URL for password reset.

`RESET_PASSWORD_CALLBACK_URI`

See [Environment Variables](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/environment-variables.md).

## Best Practices for Password Reset

- Implement rate limiting to prevent abuse of password reset. For example, if you’re using embedded CDN (eCDN), you can apply [eCDN Rate Limiting Rules](https://developer.salesforce.com/docs/commerce/commerce-api/guide/cdn-rate-limiting-rules.html).
- Use robust security measures to protect shopper accounts. For example, if you’re using a third-party content delivery network (CDN) such as Cloudfare, you can [Block requests by Threat Score](https://developers.cloudflare.com/waf/custom-rules/use-cases/block-ip-reputation/).
- Track shopper usage of authentication options and diagnose issues efficiently. For example, use [Log Center](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/debugging.html#debug-using-log-center) to access logs from Managed Runtime (MRT) and your B2C Commerce instance.

## Troubleshoot Password Reset

This section provides a suggested solution for a common error that you can encounter related to password reset.

### Password Reset Email Delivery Failure

**Potential Cause:** The email delivery service takes longer than expected or the shopper didn’t receive the email.

**Suggested Solution:** Include a resend option or allow shoppers to enter a backup contact method. Check for issues with spam filters.

## See Also

- [Password Reset](https://developer.salesforce.com/docs/commerce/commerce-api/guide/slas-password-reset.html)
