---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b7e1d9c13ef854c50295f7150ce3ae9429dcbf3b4e27fa8f3762b8efefa1a115
title: Add Functionality to an Authentication Provider
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sso_provider_addl_params.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sso_provider_addl_params.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0465bea043c206c8622e6daba6dc9f44b4b34d879c02d7bb8a2bd20d2d20573f
description: After you set up single sign-on (SSO) with an authentication provider, Salesforce generates several client configuration URLs, such as the Single Sign-On Initialization URL. These client configuration URLs support request parameters, which you can use to add functions to your authentication provider. For example, use these parameters to get customized permissions from the third party or direct users to a specific location after authenticating.
products:
  - Security
release: "264"
---
# Add Functionality to an Authentication Provider

After you set up single sign-on (SSO) with an authentication provider, Salesforce generates several client configuration URLs, such as the Single Sign-On Initialization URL. These client configuration URLs support request parameters, which you can use to add functions to your authentication provider. For example, use these parameters to get customized permissions from the third party or direct users to a specific location after authenticating.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d22905e68">User
            Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22905e68 ">To view the settings:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22905e68 ">View Setup and Configuration</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22905e68 ">To edit the settings:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22905e68 ">
            <p>Customize Application </p>
            <p style="margin-bottom:0;">AND</p>
            <p style="margin-bottom:0;"> Manage Auth.
              Providers</p>
          </td>

        </tr>
      </tbody>
    </table>

Salesforce generates these client configuration URLs.

- Test-Only Initialization URL—Use this URL to test whether you set up the third party correctly. Open the URL and log in to the third party. Then, you’re redirected back to your Salesforce org with a map of attributes.
- Single Sign-On Initialization URL—Use this URL to direct users to perform SSO into your org from the third party. The user opens the URL and logs in to the third party. The third party creates or updates a user account and then logs the user into Salesforce with that account.
- Existing User Linking URL—Use this URL to link users in your org to an existing account in the third party. The user opens this URL, logs in to the third party, and logs in to Salesforce, creating a link between accounts.
- OAuth-Only Initialization URL—Use this URL to obtain OAuth access tokens after the user authenticates. This flow provides for third-party data access but not SSO.
- Callback URL— For each of the other client configuration URLs, the authentication provider sends information back to the callback URL.

Add request parameters to your client configuration URLs as needed. For example, you want to link users in your org to their existing Facebook account and then allow Facebook to request profile access. Add a scope parameter to the Existing User Linking URL. When users go to this URL, they log in to Facebook and your org and receive a request for Facebook to access their Salesforce profile information.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)

Note For Janrain providers, add request parameters to the appropriate callback URL.

- (Salesforce authentication providers only) [Authorization Endpoint](https://help.salesforce.com/s/articleView?id=xcloud.sso_provider_addl_params_authorization.htm&release=264.0.0&type=5 "When you set up a Salesforce authentication provider, use an authorization endpoint host request parameter to send users to a specific page to approve authorization requests. You can use this parameter only for Salesforce authentication providers. You can’t use it to send users to an authorization page outside of a Salesforce domain.")—Sends the user to a specific endpoint for authorization, such as a custom domain.
- [Experience Cloud](https://help.salesforce.com/s/articleView?id=xcloud.sso_provider_addl_params_community.htm&release=264.0.0&type=5 "When you set up single sign-on (SSO) with an authentication provider, use the Experience Cloud site URL request parameter to send users to a specific site after authenticating. With the site parameter, you can determine whether a user logs in to your Salesforce org or in to an Experience Cloud site. This parameter can also change what type of user the registration handler creates.")—Sends the user to a specific site after authentication.
- [Expid](https://help.salesforce.com/s/articleView?id=xcloud.sso_provider_addl_params_expid.htm&release=264.0.0&type=5 "When you set up single sign-on (SSO) with an authentication provider for your Salesforce Experience Cloud site, use the expid request parameter to deliver different experiences to users.")—Delivers different user experiences. For example, use the expid parameter to provide different registration processes for users based on what language they speak.
- [Prompt](https://help.salesforce.com/s/articleView?id=xcloud.sso_provider_addl_params_prompt.htm&release=264.0.0&type=5 "When you set up single sign-on (SSO) with an authentication provider, you can optionally add the prompt URL request parameter to client configuration URLs. This parameter specifies how the authorization server prompts the user to log in again and reapprove data access. For example, you can make a user log in again after signing up for an account.")—Specifies how the authorization server prompts the user for reauthentication and reapproval. For example, prompt a user to log in again after creating an account.
- [Scope](https://help.salesforce.com/s/articleView?id=xcloud.sso_provider_addl_params_scope.htm&release=264.0.0&type=5 "When you set up single sign-on (SSO) with an authentication provider, use the scope parameter to customize data requests to a third party, like Facebook. For example, request access to the email address listed on a user’s Facebook profile. You can use this parameter with every authentication provider except Janrain.")—Customizes what the third party is allowed to request from users. For example, allow the third party to request access to a user’s profile information.
- [Site](https://help.salesforce.com/s/articleView?id=xcloud.sso_provider_addl_params_site.htm&release=264.0.0&type=5 "When you set up single sign-on (SSO) with an authentication provider, use the site request parameter to log in users to a site. You can also link to a site user.")—Enables you to use the authentication provider with a site.
- [Protected URL Redirect Parameters](https://help.salesforce.com/s/articleView?id=xcloud.sso_provider_addl_params_redirect.htm&release=264.0.0&type=5 "When you set up single sign-on (SSO) with an authentication provider, use protected URL redirect parameters to redirect users to *.force.com pages and prevent malicious redirects.")—Send the user to a specified location after authentication or after clicking the **Back**, **Save**, or **Cancel** buttons.

## Configuration Help

- **[Dynamically Add Functionality to an Authentication Provider](https://help.salesforce.com/s/articleView?id=xcloud.sso_provider_param_forward_allowlist.htm&release=264.0.0&type=5)**  
    For the most flexibility with authentication provider functionality, create your own URL parameter forwarding allowlist. With an allowlist, you can dynamically add allowlisted parameters to your client configuration URLs at runtime and forward them to the third-party provider. For example, forward the user's language preferences to the third-party provider so that the provider's login page displays in the user's desired language.
- **[Control Where You Send Users for Authorization](https://help.salesforce.com/s/articleView?id=xcloud.sso_provider_addl_params_authorization.htm&release=264.0.0&type=5)**  
    When you set up a Salesforce authentication provider, use an authorization endpoint host request parameter to send users to a specific page to approve authorization requests. You can use this parameter only for Salesforce authentication providers. You can’t use it to send users to an authorization page outside of a Salesforce domain.
- **[Direct Users to an Experience Cloud Site after Authentication](https://help.salesforce.com/s/articleView?id=xcloud.sso_provider_addl_params_community.htm&release=264.0.0&type=5)**  
    When you set up single sign-on (SSO) with an authentication provider, use the Experience Cloud site URL request parameter to send users to a specific site after authenticating. With the site parameter, you can determine whether a user logs in to your Salesforce org or in to an Experience Cloud site. This parameter can also change what type of user the registration handler creates.
- **[Control Your Authentication Provider User Experience](https://help.salesforce.com/s/articleView?id=xcloud.sso_provider_addl_params_expid.htm&release=264.0.0&type=5)**  
    When you set up single sign-on (SSO) with an authentication provider for your Salesforce Experience Cloud site, use the expid request parameter to deliver different experiences to users.
- **[Prompt Users to Reauthenticate and Reauthorize](https://help.salesforce.com/s/articleView?id=xcloud.sso_provider_addl_params_prompt.htm&release=264.0.0&type=5)**  
    When you set up single sign-on (SSO) with an authentication provider, you can optionally add the prompt URL request parameter to client configuration URLs. This parameter specifies how the authorization server prompts the user to log in again and reapprove data access. For example, you can make a user log in again after signing up for an account.
- **[Customize Relying Party Data Requests](https://help.salesforce.com/s/articleView?id=xcloud.sso_provider_addl_params_scope.htm&release=264.0.0&type=5)**  
    When you set up single sign-on (SSO) with an authentication provider, use the scope parameter to customize data requests to a third party, like Facebook. For example, request access to the email address listed on a user’s Facebook profile. You can use this parameter with every authentication provider except Janrain.
- **[Support Salesforce Sites for an Authentication Provider](https://help.salesforce.com/s/articleView?id=xcloud.sso_provider_addl_params_site.htm&release=264.0.0&type=5)**  
    When you set up single sign-on (SSO) with an authentication provider, use the site request parameter to log in users to a site. You can also link to a site user.
- **[Redirect Users to Secure URLs](https://help.salesforce.com/s/articleView?id=xcloud.sso_provider_addl_params_redirect.htm&release=264.0.0&type=5)**  
    When you set up single sign-on (SSO) with an authentication provider, use protected URL redirect parameters to redirect users to \*.force.com pages and prevent malicious redirects.