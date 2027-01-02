---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 89dd688ec94d1d5c7c4b9c9ea14e3a1fc596b0561174ec7b685941ecd1e1bbde
title: Connecting to the API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/ajax/guides/ajax/sforce-api-ajax-connecting.md
canonical_url: https://developer.salesforce.com/docs/platform/ajax/guide/sforce-api-ajax-connecting.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9c403332027ee704090996c72be73cefbbffef9f091578dde42e4dcaa798286b
products:
  - Salesforce Platform
---

# Connecting to the API

The first portion of any JavaScript code that uses the AJAX Toolkit must make the toolkit available to the JavaScript code. The syntax for this is different depending on whether you are embedding JavaScript in a Visualforce page, or a button or link.

**note:** API calls using the AJAX Toolkit always use the latest version of installed packages. If you're working with Visualforce components, keep in mind that you cannot access deleted components from previous package versions using the API.

For Visualforce pages or any source other than a custom `onclick` JavaScript button, specify a `<script>` tag that points to the toolkit file:

```html
<apex:page>
  <script
    type="text/javascript"
    src="../../soap/ajax/68.0/connection.js"
  ></script>
  <script type="text/javascript">
         sforce.connection.sessionId='{!GETSESSIONID()}';
    ...
  </script>
</apex:page>
```

For Visualforce pages where `<apex:page showHeader="false">`, you must first set `var __sfdcSiteUrlPrefix = '{!$Site.Prefix}'` before you load the toolkit file:

```html
<apex:page showHeader="false">
  <script type="text/javascript">
    var __sfdcSiteUrlPrefix = "{!$Site.Prefix}";
  </script>
  <script
    type="text/javascript"
    src="{!$Site.Prefix}/soap/ajax/68.0/connection.js"
  ></script>
  <script type="text/javascript">
         sforce.connection.sessionId='{!GETSESSIONID()}';
    ...
  </script>
</apex:page>
```

Alternatively, you can set the site path directly on the `UserContext` JavaScript object with `UserContext.siteUrlPrefix = '{!$Site.Prefix}';`.

For a custom `onclick` JavaScript button, use `!requireScript` to point to the toolkit file:

```html
<body>
  {!requireScript("/soap/ajax/68.0/connection.js")} ...
</body>
```

The AJAX Toolkit picks up the endpoint and manages the session ID. You do not need to set them.

The version of the AJAX Toolkit is in the URL.

After this script executes, the toolkit is loaded and a global object, `sforce.connection`, is created. This object contains all of the API calls and AJAX Toolkit methods, and manages the session ID. No other session management is needed.

## Connect from Outside Salesforce

Visualforce pages and custom buttons run inside a Salesforce session, so the toolkit gets the session automatically. When your JavaScript runs outside these contexts, you authenticate yourself.

In API version 65.0 and later, the AJAX Toolkit doesn't support `login()`. Instead, use an external client app or a connected app to get an OAuth access token. Then pass the access token to `sforce.connection.init()` with the full SOAP API endpoint URL. For information about getting an access token, see [OAuth Authorization Flows](https://help.salesforce.com/s/articleView?id=xcloud.remoteaccess_oauth_flows.htm&type=5) in Salesforce Help.

```javascript
sforce.connection.init(
  accessToken,
  "https://MyDomainName.my.salesforce.com/services/Soap/u/68.0",
);
```

When the access token expires, API calls return an `INVALID_SESSION_ID` or `INVALID_AUTH_HEADER` fault. Get a new access token and call `init()` again. For a complete example, see [Examples of Synchronous Calls](https://developer.salesforce.com/docs/platform/ajax/guide/sforce-api-ajax-more-samples.md).

## Security Tokens for login()

This information applies only to `login()` calls in API version 64.0 and earlier.

Salesforce checks the IP address from which the client app is logging in and blocks logins from unknown IP addresses. For a blocked login via the API, Salesforce returns a login fault. Then, the user must add their security token to the end of their password in order to log in. A security token is an automatically-generated key from Salesforce. For example, if a user's password is `mypassword`, and their security token is `XXXXXXXXXX`, then the user must enter `mypasswordXXXXXXXXXX` to log in. Users can obtain their security token by changing their password or resetting their security token via the Salesforce user interface. When a user changes their password or resets their security token, Salesforce sends a new security token to the email address on the user's Salesforce record. The security token is valid until a user resets their security token, changes their password, or has their password reset. When the security token is invalid, the user must repeat the login process to log in. To avoid this, the administrator can make sure the client's IP address is added to the organization's list of trusted IP addresses. For more information, see “Security Token” in the in the [SOAP API Developer Guide](https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/apex_api.pdf).

We recommend that you obtain your security token via the Salesforce user interface from a trusted network prior to attempting to access Salesforce from a new location.

If single sign-on (SSO) is enabled, users who access the API or a desktop client can't log in unless their IP address is included on your org's list of trusted IP addresses or on their profile, if their profile has IP address restrictions set. The delegated authentication authority usually handles login lockout policies for users with the Uses Single Sign-On permission. However, if the security token is enabled, your login lockout settings determine how many times a user can try to log in with an invalid security token before getting locked out. For more information, see Setting Login Restrictions and Setting Password Policies in Salesforce Help.
