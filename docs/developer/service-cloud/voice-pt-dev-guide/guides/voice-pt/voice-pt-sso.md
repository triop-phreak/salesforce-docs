---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c459fe2b571b09694d2a365d0a85fdc7a79daaed12702c32f1d36d18776c99d6
title: Set Up Single Sign-On
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-pt-dev-guide/guides/voice-pt/voice-pt-sso.md
canonical_url: https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-sso.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f0f1bbbe6933abad4927d49e5cfb903eddd1fadfc5639f5bcd0bdc5c65e7d017
products:
  - Service Cloud Voice
---

# Set Up Single Sign-On

Set up single sign-on (SSO) to test it for your solution.

## Set Up the SSO External Client App and Salesforce with Identity Provider (IdP)

1.  From Setup, enter `Identity Provider` in the Quick Find box, then select **Identity Provider** and enable it.
2.  To download the certificate and metadata file for using Salesforce as an IdP, under Identity Provider Setup, click **Download Metadata**.

    ![Identity provider setup with download metadata circled](https://developer.salesforce.com/media/voice-pt-dev-guide/download_metadata.png)

3.  Create an external client app (ECA) to use for authentication.

    **note:** We recommend using an external client app for authorization instead of a connected app. Starting in Spring ’26, customers can’t create a connected app unless they request the ability to create connected apps from Salesforce Support. To migrate a preexisting connected app, see [Create an External Client App from a Connected App](https://help.salesforce.com/s/articleView?id=xcloud.migrate_connected_app_to_external_client_app.htm).

    1.  [Create an external client app](https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm) and set Distribution State set to **Local**.
    2.  To enable and configure SAML, [configure the external client app's SAML 2.0 settings and policies](https://help.salesforce.com/s/articleView?id=xcloud.configure_external_client_app_saml.htm).
4.  To allow access to the app, update the ECA App policies.

    1.  From Setup, enter `External Client App Manager` in the Quick Find box. Select your external client app.
    2.  Click **Edit**.
    3.  On the Policies tab, under App Policies, select profiles for users who need access to SSO login or select permission sets that you’re using for Salesforce Voice.
5.  Save your changes.
6.  To test the IdP SSO login, in the Policies tab under SAML Policies, expand SAML Login Info, and click the IdP-Initiated Login URL.

## Perform Headless SSO

If a telephony system login page isn’t needed, you can use a headless single sign-on (SSO) to your service. Salesforce sends a message to the connector iFrame with the entire contact center configuration as defined in {contactCenterName}.callCenter. Use these details to allow SSO, and notify Salesforce by returning a fulfilled Promise with a value of type `InitResult` when the Promise is successful or rejected.

To set up single sign-on (SSO), configure your Salesforce org as the SAML identity provider. For help, see:

-   [Set Up SSO External Client App and Salesforce with Identity Provider](#set-up-the-sso-external-client-app-and-salesforce-with-identity-provider-idp)
-   [Salesforce as an Identity Provider](https://help.salesforce.com/s/articleView?id=xcloud.sso_sfdc_idp_parent.htm)

Here’s a sample contact center configuration sent from Salesforce during connector init:

![Contact center  configuration code sample](https://developer.salesforce.com/media/voice-pt-dev-guide/sample_contact_center_configuration.png)

```javascript
init(ssoConfig) {
  const ssoResult = pbx.performSSO(ssoConfig)
  if (ssoResult.success) {
    return Promise.resolve(new InitResult({}));
  } else {
    return Promise.reject("Failed to login");
  }
}
```

If SSO is successful, the SSO dialer is enabled to allow the rep to make outbound calls.

![Omni phone interface with Phone tab highlighted](https://developer.salesforce.com/media/voice-pt-dev-guide/scv_omni_phone.png)

If SSO fails, the base connector dispatches a CAN_NOT_LOG_IN error. The rep receives an error message in the Omni-Channel utility or the Salesforce window, and their keypad remains disabled.

![Omni phone interface with login error](https://developer.salesforce.com/media/voice-pt-dev-guide/omni_phone_error.png)

![Service console with login error](https://developer.salesforce.com/media/voice-pt-dev-guide/omni_console_login_error.png)

**See Also**  


-   [*Service Cloud Connector API Reference*](https://developer.salesforce.com/docs/service/service-connector-api/overview)

