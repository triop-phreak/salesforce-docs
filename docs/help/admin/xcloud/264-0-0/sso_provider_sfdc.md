---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 36beef2aa78fd800c23edecf0d2446ed7e3eeb44657f4ceb9eee92145d1b8116
title: Configure a Salesforce Authentication Provider
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sso_provider_sfdc.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sso_provider_sfdc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1672dce92ed08dc50cac7913953935c7357c782e2faa67202660f6f4249d5679
description: To set up single sign-on (SSO) between two Salesforce orgs, configure a Salesforce authentication provider. Your users can log in to one org, the relying party, by using credentials from an identity provider org.
products:
  - Security
release: "264"
---
# Configure a Salesforce Authentication Provider

To set up single sign-on (SSO) between two Salesforce orgs, configure a Salesforce authentication provider. Your users can log in to one org, the relying party, by using credentials from an identity provider org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d16264e70">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16264e70 ">To view the settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16264e70 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16264e70 ">To edit the settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16264e70 ">
              <p>Customize Application </p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;"> Manage Auth. Providers</p>
            </td>

          </tr>
        </tbody>
      </table>

To configure a Salesforce authentication provider, complete these high-level tasks.

- Set up a registration handler.
- In the identity provider org, create an external client app.
- In the relying party org, define the Salesforce authentication provider.
- Test the connection.
- Add the authentication provider to your login page for the relying party org.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)

Note For sandbox use cases, you can skip some of these steps and [Configure a Salesforce-Managed Authentication Provider](https://help.salesforce.com/s/articleView?id=xcloud.sso_provider_global_auth.htm&release=264.0.0&type=5 "To simplify authentication provider setup for sandbox use cases, use Salesforce-managed third-party apps. This process saves you the time and effort of creating your own third-party app and managing its credentials. Salesforce provides third-party apps for several common providers, such as Google, Microsoft, and Slack."). For production use cases, always create your own Salesforce external client app and use its credentials for your authentication provider. The Salesforce-managed app can experience downtime and isn't recommended for production.

#### See Also

- [Add Functionality to an Authentication Provider](https://help.salesforce.com/s/articleView?id=xcloud.sso_provider_addl_params.htm&release=264.0.0&type=5 "After you set up single sign-on (SSO) with an authentication provider, Salesforce generates several client configuration URLs, such as the Single Sign-On Initialization URL. These client configuration URLs support request parameters, which you can use to add functions to your authentication provider. For example, use these parameters to get customized permissions from the third party or direct users to a specific location after authenticating.")
- [Authentication Provider SSO](https://help.salesforce.com/s/articleView?id=xcloud.sso_authentication_providers.htm&release=264.0.0&type=5 "With authentication providers, your users can log in to your Salesforce org or Experience Cloud site with single sign-on (SSO) using credentials from a third party. Authentication providers also give your users access to protected third-party data. Salesforce offers several ways to configure authentication providers, such as with OpenID Connect or with a custom OAuth 2.0 configuration. Which protocol you can use depends on the third party.")

## Set Up a Registration Handler

To use an authentication provider for single sign-on, you must create a registration handler. The registration handler creates users and updates existing users who access Salesforce via the identity provider. You can set up a registration handler with Apex or Flow Builder. For more information, see [Create an Authentication Provider Registration Handler](https://help.salesforce.com/s/articleView?id=xcloud.sso_create_registration_handler.htm&release=264.0.0&type=5 "To set up single sign-on (SSO) with an authentication provider, you must set up a registration handler. The registration handler creates and updates Salesforce users after they authenticate with the identity provider. To set up a registration handler, you can use Flow Builder or Apex.").

## Create an App in the Identity Provider Org

To integrate the identity provider org with the relying party, you need credentials, a consumer key and consumer secret, that represent the identity provider org. To generate these credentials, [create an external client app](https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm&language=en_US).

## Define the Salesforce Authentication Provider in the Relying Party Org

To set up the authentication provider in your org, you need the values from the Consumer Key and Consumer Secret fields of the external client app definition.

1. In the relying party org, from [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **Auth. Providers**.
2. Click **New**.
3. For the provider type, select **Salesforce**.
4. Enter a name for the provider.
5. Enter the URL suffix, which is used in the client configuration URLs. For example, if the URL suffix of your provider is MySFDCProvider, your SSO URL is similar to https://mydomain\_url or site\_url /services/auth/sso/MySFDCProvider.
6. Paste the consumer key value from the external client app definition into the Consumer Key field.
7. Paste the consumer secret value from the external client app definition into the Consumer Secret field.
8. Optionally, set the following fields.
    
    - For Authorize Endpoint URL, specify an OAuth authorization URL.
        
        For Authorize Endpoint URL, we recommend that you use the org's My Domain login URL, which you can find on the My Domain page in Setup. The URL must end in `.salesforce.com`, and the path must end in `/services/oauth2/authorize`. For example, `https://MyDomainName.my.salesforce.com/services/oauth2/authorize`.
    - For Token Endpoint URL, specify an OAuth token URL.
        
        For Token Endpoint URL, the host name can include a sandbox or custom domain name. The URL must end in `.salesforce.com`, and the path must end in `/services/oauth2/token`. For example, `https://login.salesforce.com/services/oauth2/token`.
    - To automatically enable the OAuth 2.0 Proof Key for Code Exchange (PKCE) extension, which improves security, select **Use Proof Key for Code Exchange (PKCE) Extension**. For more information on how this setting helps secure your provider, see [Proof Key for Code Exchange (PKCE) Extension](https://help.salesforce.com/s/articleView?id=xcloud.remoteaccess_pkce.htm&type=5&language=en_US).
    - For Default Scopes, enter the scopes to send along with the request to the authorization endpoint. Otherwise, the hard-coded default is used.
        
        For more information, see [Customize Relying Party Data Requests](https://help.salesforce.com/s/articleView?id=xcloud.sso_provider_addl_params_scope.htm&release=264.0.0&type=5 "When you set up single sign-on (SSO) with an authentication provider, use the scope parameter to customize data requests to a third party, like Facebook. For example, request access to the email address listed on a user’s Facebook profile. You can use this parameter with every authentication provider except Janrain.").
    - If the authentication provider was created after the Winter ’15 release, the **Include identity organization’s organization ID for third-party account linkage** option no longer appears. Before Winter ’15, the destination org couldn’t differentiate between users with the same user ID on different orgs. For example, two users with the same user ID in different orgs were seen as the same user. As of Winter ’15, user identities contain the org ID, so this option isn’t needed. For older authentication providers, enable this option to keep identities separate in the destination org. When you enable this option, your users must reapprove all third-party links. The links are listed in the Third-Party Account Links section of a user’s detail page.
    - If you enter a consumer key and consumer secret, the consumer secret is included in SOAP API responses by default. To hide the secret in SOAP API responses, deselect **Include Consumer Secret in SOAP API Responses**. Starting in November 2022, the secret is always replaced in Metadata API responses with a placeholder value. On deployment, replace the placeholder with your consumer secret as plain text, or modify the value later through the UI.
    - For Custom Error URL, enter the URL for the provider to use to report any errors.
    - For Custom Logout URL, enter a URL to provide a specific destination for users after they log out, if they authenticated using the SSO flow. Use this field to direct users to a branded logout page or destination other than the default Salesforce logout page. The URL must be fully qualified with an http or https prefix, such as https://acme.my.salesforce.com.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_tip.png)
    
    Tip Configure [single logout](https://help.salesforce.com/s/articleView?id=xcloud.slo_about.htm&release=264.0.0&type=5 "With single logout (SLO), users can log out from the identity provider and the service provider by logging out from either of them. Whether Salesforce is the service provider or identity provider, you can enable SLO with SAML or OpenID Connect. SLO can increase security and save users time by removing manual logout from every individual application.") (SLO) to automatically log out a user from Salesforce and the identity provider. As the relying party, Salesforce supports OpenID Connect SLO when the user logs out from the identity provider or Salesforce.
9. To use an Apex registration handler, take these steps.
    1. For Registration Handler Type, select **Apex**.
    2. For Registration Handler, select an existing Apex class that implements the `Auth.RegistrationHandler` interface. Or, to create an template for the registration handler, click **Automatically create a registration handler template**. Edit this class later, and modify the default content before using it.
10. To use a flow for your registration handler, take these steps.
    1. For Registration Handler Type, select **Flow**.
    2. For Registration Handler, select an existing flow of the Identity User Registration flow type.
    3. Select a default profile. A default profile is required to run the registration handler. If you don't specify a default profile here, set the default profile in the flow itself.
        
        If you use the Authentication Provider User Registration flow template, the profile that you set here is automatically stored in the defaultProfileId variable.
    4. Select a default account. If you use your authentication provider for Experience Cloud sites, this account stores new internal users.
        
        If you use the Authentication Provider User Registration flow template, the profile that you set here is automatically stored in the defaultAccountId variable.
11. For Execute Registration As, select an execution user to run the Apex class or flow. The user must have the Manage Users permission.
    
    Execute Registration As provides the context in which the registration handler runs. In production, you typically create a system user for the Execute Registration As user. This way, operations performed by the handler are easily traced back to the registration process. For example, if a contact is created, the system user creates it.
12. To use a portal with your provider, select the portal from the Portal dropdown list.
13. For Icon URL, add a path to an icon to display as a button on the login page for a site. This icon applies to an Experience Cloud site only. It doesn’t appear on your Salesforce login page or My Domain login URL. Users click the button to log in with the associated authentication provider for the site.
    
    Specify a path to your own image, or copy the URL for one of our sample icons into the field.
14. To use the Salesforce multi-factor authentication (MFA) functionality instead of your identity provider’s MFA service, select **Use Salesforce MFA for this SSO provider**. This setting triggers MFA only for users who have MFA applied to them directly. For more information, see [Use Salesforce MFA for SSO (Salesforce Orgs)](https://help.salesforce.com/s/articleView?id=xcloud.mfa_sso_logins.htm&release=264.0.0&type=5 "To help prevent unauthorized access to your account, Salesforce requires multi-factor authentication (MFA) when users log in via single sign-on (SSO). You can use the MFA service included in the Salesforce platform to satisfy this requirement. With this approach, when users log in to Salesforce, they're prompted to provide an MFA verification method to confirm their identity.").
15. Click **Save**.
    
    Note the value of the Client Configuration URLs. You need the callback URL to complete the last step. Use the Test-Only initialization URL to check your configuration. Also note the Auth. Provider ID value because you use it with the `Auth.AuthToken` Apex class.
16. In the identity provider org, return to the external client app definition that you created earlier from Setup. Paste the callback URL value from the authentication provider into the Callback URL field.

Several client configuration URLs are generated after defining the authentication provider.

Client configuration URLs support additional request parameters that enable you to direct users to log in to specific sites, obtain customized permissions from the third party, or go to a specific location after authenticating.

## Test the SSO Connection

In a browser, open the Test-Only Initialization URL on the Auth. Provider detail page. It redirects you to the authentication provider and asks you to sign in. You’re then asked to authorize your app. After you authorize, you’re redirected to Salesforce.

## Add the Authentication Provider to Your Login Page

- For orgs, see [Add an Authentication Provider to Your Org's Login Page](https://help.salesforce.com/s/articleView?id=xcloud.sso_provider_org_login_page.htm&release=264.0.0&type=5 "After you set up an authentication provider, make it easy for your employees to use it by adding it to your org’s login page.").
- For Experience Cloud sites, see [Add an Authentication Provider to Your Experience Cloud Site’s Login Page](https://help.salesforce.com/s/articleView?id=xcloud.sso_provider_customer_add_login_option.htm&release=264.0.0&type=5 "After you set up an authentication provider, make it easy for customers and partners to use it by adding it to your Experience Cloud site’s login page.").