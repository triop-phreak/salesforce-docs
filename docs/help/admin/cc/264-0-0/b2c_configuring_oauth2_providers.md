---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1a6bea5a94c99b1433b63317cfc30a0510b41b81dc79de5a3425fec564ff5404
title: Configure OAuth2 Providers for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_configuring_oauth2_providers.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_configuring_oauth2_providers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 497fc7dfef60f2d58ac745d9e8486d5af832a2fd91d0772bfec7ead63cf83f13
description: Configure OAuth2 providers so that users can authorize through external providers, such as GitHub or Microsoft.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Configure OAuth2 Providers for B2C Commerce

Configure OAuth2 providers so that users can authorize through external providers, such as GitHub or Microsoft.

Before you configure OAuth2 providers, register your site with the providers you want to use.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

1. In Business Manager, open the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration**.
2. Go to **Global Preferences** | **OAuth2 Providers**.
3. To create a provider, click **New** or **New from Template**. To edit an existing provider record, click its ID.
    
    Google Plus is deprecated, so don't use the Google Plus template. For instructions on how to use Google, including migrating from Google Plus, see the Google developer documentation.
4. On the Global Preferences OAuth2 Providers Edit page, edit or create these details. <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <tbody><tr class="">
            <td style="vertical-align:top;" headers="d254814e90-option" id="d254814e94">ID</td>

            <td style="vertical-align:top;" headers="d254814e90-desc d254814e94">(Required) A unique ID for the provider. Changing the ID affects existing customer profiles that use the provider.</td>

          </tr>
          <tr class="">
            <td style="vertical-align:top;" headers="d254814e90-option" id="d254814e103">Description</td>

            <td style="vertical-align:top;" headers="d254814e90-desc d254814e103">A description of the provider.</td>

          </tr>
          <tr class="">
            <td style="vertical-align:top;" headers="d254814e90-option" id="d254814e112">Client ID</td>

            <td style="vertical-align:top;" headers="d254814e90-desc d254814e112">Get the client ID from your provider.</td>

          </tr>
          <tr class="">
            <td style="vertical-align:top;" headers="d254814e90-option" id="d254814e121">Client Secret</td>

            <td style="vertical-align:top;" headers="d254814e90-desc d254814e121">When a client registers with an OAuth2 provider, the provider issues the
              client a confidential client secret. B2C Commerce encrypts the value of this field in the database, but the value reverts to plain text when you export it from or import it into the database.</td>

          </tr>
          <tr class="">
            <td style="vertical-align:top;" headers="d254814e90-option" id="d254814e130">Scopes</td>

            <td style="vertical-align:top;" headers="d254814e90-desc d254814e130">The scope matches the scopes that the OAuth2 provider makes available. You configure a scope for a website when you register the website with the provider. Scopes are provider-specific and aren't standardized. For more information, see section <a href="http://tools.ietf.org/html/rfc6749#section-3.3" target="_blank">3.3
                Access Token Scope</a> in the OAuth2 specification.</td>

          </tr>
          <tr class="">
            <td style="vertical-align:top;" headers="d254814e90-option" id="d254814e144">Authorization URL</td>

            <td style="vertical-align:top;" headers="d254814e90-desc d254814e144">The authorization URL is the URL of the provider where the initial OAuth2
              handshake occurs. For more information, see section <a href="http://tools.ietf.org/html/rfc6749#section-3.1" target="_blank">3.1
                Authorization Endpoint</a> in the OAuth2 specification.</td>

          </tr>
          <tr class="">
            <td style="vertical-align:top;" headers="d254814e90-option" id="d254814e157">Token URL</td>

            <td style="vertical-align:top;" headers="d254814e90-desc d254814e157">The token URL is the URL of the provider where the token was requested.
              For more information, see section <a href="http://tools.ietf.org/html/rfc6749#section-3.2" target="_blank">3.2 Token
                Endpoint</a> in the OAuth2 specification.</td>

          </tr>
          <tr class="">
            <td style="vertical-align:top;" headers="d254814e90-option" id="d254814e170">User Info URL</td>

            <td style="vertical-align:top;" headers="d254814e90-desc d254814e170">The user info URL is the provider URL that returns user information, such as
              first name, last name, or email. For more information, see section <a href="http://tools.ietf.org/html/rfc6749#section-7" target="_blank">7 Accessing Protected
                Resources</a> in the OAuth2 specification.</td>

          </tr>
          <tr class="">
            <td style="vertical-align:top;" headers="d254814e90-option" id="d254814e183">User Info URL Access Token Name</td>

            <td style="vertical-align:top;" headers="d254814e90-desc d254814e183">
              <p>When someone makes a request to the User Info URL, the request includes the access token value as a URL query parameter. This parameter value
                specifies the name of the query parameter. For most providers, it's <code>access_token</code>, but some providers use a different name. For example,
                for LinkedIn, it's <code>oauth2_access_token</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td style="vertical-align:top;" headers="d254814e90-option" id="d254814e201">Redirect Pipeline Name</td>

            <td style="vertical-align:top;" headers="d254814e90-desc d254814e201">After the OAuth2 provider grants access to the client app, the provider
              returns control to the specified pipeline node.</td>

          </tr>
        </tbody></table>
5. Click **Apply**.

#### See Also

- [Configure Login Settings for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_login_settings.htm&release=264.0.0&type=5 "Configure user password restrictions and login lockout policies. All possible values comply with the Payment Card Industry Data Security Standard (PCI DSS). To comply with PCI DSS, Business Manager logs users out after 15 minutes of inactivity. You can't change this timeout value.")