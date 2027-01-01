---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ee694160a223e2e2f6ada976f2549be0cd63a278552bc40c97c850c04c00a8fb
title: Configure a Janrain Authentication Provider
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sso_provider_janrain.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sso_provider_janrain.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dac7253b5625e0021dfef5b4d5faa578e3b1f5178998d43be3f42b653ed3a3ea
description: Configure Janrain as an authentication provider so your users can log in to Salesforce using their Janrain credentials.
products:
  - Security
release: "264"
---
# Configure a Janrain Authentication Provider

Configure Janrain as an authentication provider so your users can log in to Salesforce using their Janrain credentials.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d44499e70">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d44499e70 ">To view the settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d44499e70 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d44499e70 ">To edit the settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d44499e70 ">
              <p>Customize Application </p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;"> Manage Auth. Providers</p>
            </td>

          </tr>
        </tbody>
      </table>

Setting up a Janrain authentication provider is slightly different from setting up other providers. You don’t use the single sign-on (SSO) URL that you obtain after registering your provider with Salesforce to start the flow. Instead, you use Janrain’s login widget deployed on your site.

To set up your Janrain provider, follow these steps.

- Set up a registration handler.
- Register a Janrain app.
- Define the Janrain provider in Salesforce.
- Get the login widget code from Janrain.
- Create a site to call the login widget.

#### See Also

- [Add Functionality to an Authentication Provider](https://help.salesforce.com/s/articleView?id=xcloud.sso_provider_addl_params.htm&release=264.0.0&type=5 "After you set up single sign-on (SSO) with an authentication provider, Salesforce generates several client configuration URLs, such as the Single Sign-On Initialization URL. These client configuration URLs support request parameters, which you can use to add functions to your authentication provider. For example, use these parameters to get customized permissions from the third party or direct users to a specific location after authenticating.")
- [Authentication Provider SSO](https://help.salesforce.com/s/articleView?id=xcloud.sso_authentication_providers.htm&release=264.0.0&type=5 "With authentication providers, your users can log in to your Salesforce org or Experience Cloud site with single sign-on (SSO) using credentials from a third party. Authentication providers also give your users access to protected third-party data. Salesforce offers several ways to configure authentication providers, such as with OpenID Connect or with a custom OAuth 2.0 configuration. Which protocol you can use depends on the third party.")

## Set Up a Registration Handler

To use an authentication provider for single sign-on, you must create a registration handler. The registration handler creates users and updates existing users who access Salesforce via the identity provider. You can set up a registration handler with Apex or Flow Builder. For more information, see [Create an Authentication Provider Registration Handler](https://help.salesforce.com/s/articleView?id=xcloud.sso_create_registration_handler.htm&release=264.0.0&type=5 "To set up single sign-on (SSO) with an authentication provider, you must set up a registration handler. The registration handler creates and updates Salesforce users after they authenticate with the identity provider. To set up a registration handler, you can use Flow Builder or Apex.").

## Register a Janrain App

Sign up for a Janrain account from the [Janrain website](http://www.janrain.com). After you have your Janrain account, you need the `apiKey`.

1. Select **Deployment** | **Sign-in for Web** | **Handle Tokens**.
2. Copy the `apiKey`. You need the key later when creating the Janrain provider in Salesforce.
3. Add `Salesforce` to the Janrain domain allowlist in your Janrain account at **Deployment** | **Application Settings** | **Domain Whitelist**.

## Define the Janrain Provider in Salesforce

To create a Janrain provider in Salesforce, you need the Janrain API key.

1. From [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **Auth. Providers**.
2. Click **New**.
3. For the provider type, select **Janrain**.
4. Enter a name for the provider.
5. Enter the URL suffix, which is used in the callback URL. For example, if the URL suffix of your provider is MyJanrainProvider, your SSO URL is similar to https://mydomain\_login\_url or site\_url /services/auth/sso/JanrainProvider.
6. For Consumer Secret, use the Janrain `apiKey` value.
7. If you enter a consumer key and consumer secret, the consumer secret is included in SOAP API responses by default. To hide the secret in SOAP API responses, deselect **Include Consumer Secret in SOAP API Responses**. Starting in November 2022, the secret is always replaced in Metadata API responses with a placeholder value. On deployment, replace the placeholder with your consumer secret as plain text, or modify the value later through the UI.
8. Optionally, enter a custom error URL for the provider to use to report errors.
9. Optionally, enter a custom logout URL to provide a destination for users after they log out if they authenticated using the SSO flow. Use this field to direct users to a branded logout page or destination other than the default Salesforce logout page. The URL must be fully qualified with an http or https prefix, such as https://acme.my.salesforce.com.
10. To use an Apex registration handler, take these steps.
    1. For Registration Handler Type, select **Apex**.
    2. For Registration Handler, select an existing Apex class that implements the `Auth.RegistrationHandler` interface. Or, to create an template for the registration handler, click **Automatically create a registration handler template**. Edit this class later, and modify the default content before using it.
11. To use a flow for your registration handler, take these steps.
    1. For Registration Handler Type, select **Flow**.
    2. For Registration Handler, select an existing flow of the Identity User Registration flow type.
    3. Select a default profile. A default profile is required to run the registration handler. If you don't specify a default profile here, set the default profile in the flow itself.
        
        If you use the Authentication Provider User Registration flow template, the profile that you set here is automatically stored in the defaultProfileId variable.
    4. Select a default account. If you use your authentication provider for Experience Cloud sites, this account stores new internal users.
        
        If you use the Authentication Provider User Registration flow template, the profile that you set here is automatically stored in the defaultAccountId variable.
12. For Execute Registration As, select an execution user to run the Apex class or flow. The user must have the Manage Users permission.
    
    Execute Registration As provides the context in which the registration handler runs. In production, you typically create a system user for the Execute Registration As user. This way, operations performed by the handler are easily traced back to the registration process. For example, if a contact is created, the system user creates it.
13. To use a portal with your provider, select the portal from the Portal dropdown list.
14. For Icon URL, add a path to an icon to display as a button on the login page for a site. This icon applies to an Experience Cloud site only. It doesn’t appear on your Salesforce login page or My Domain login URL. Users click the button to log in with the associated authentication provider for the site. Specify a path to your own image, or copy the URL for one of our sample icons into the field.
15. To use the Salesforce multi-factor authentication (MFA) functionality instead of your identity provider’s MFA service, select **Use Salesforce MFA for this SSO provider**. This setting triggers MFA only for users who have MFA applied to them directly. For more information, see [Use Salesforce MFA for SSO (Salesforce Orgs)](https://help.salesforce.com/s/articleView?id=xcloud.mfa_sso_logins.htm&release=264.0.0&type=5 "To help prevent unauthorized access to your account, Salesforce requires multi-factor authentication (MFA) when users log in via single sign-on (SSO). You can use the MFA service included in the Salesforce platform to satisfy this requirement. With this approach, when users log in to Salesforce, they're prompted to provide an MFA verification method to confirm their identity.").
16. Save your work.

Write down the value of the generated callback URL. You need this URL to complete the Janrain setup.

Several client configuration parameters are available after configuring Janrain as the authentication provider. Use them for the `flowtype` value in the callback URL with your Janrain login widget.

- `test`—Make sure that the third-party provider is set up correctly. The admin configures a Janrain widget to use flowtype=test, signs in to the third party, and is redirected to Salesforce with a map of attributes.
- `link`—Link existing Salesforce users to a third-party account. The user goes to a page with a Janrain widget configured to use flowtype=link, signs in to the third party, signs in to Salesforce, and approves the link.
- `sso`—Perform SSO into Salesforce from a third party using third-party credentials. The user goes to a page with a Janrain widget configured to use `flowtype=sso` and signs in to the third party. The third party creates a user or updates an existing user. Then the third party signs the user into Salesforce as that user.

Client configuration URLs support additional request parameters that enable you to direct users to log in to specific sites, obtain customized permissions from the third party, or go to a specific location after authenticating.

## Get the Login Widget Code from Janrain

Get the login widget code from Janrain for your Salesforce org.

1. From your Janrain account, select **Application** | **Sign-in for Web** | **Get the Code**.
2. Enter the callback URL value from your Janrain provider information in Salesforce along with the query parameter `flowtype=sso` as the token URL.
    
    For example:
    
    ```
    https://acme.my.salesforce.com/services/authcallback/00DD##############/JanrainApp?flowtype=sso
    ```
    
    For an Experience Cloud site, add the `community` parameter, and pass it to the login widget as the token URL. For example:
    
    ```
    janrain.settings.tokenUrl='https://acme.my.salesforce.com/services/authcallback/00DD##############/JanrainApp'​+'?flowtype=sso&community='+encodeURIComponent('https://acme.my.site.com/customers');
    ```

## Create a Site to Call the Login Widget

1. Enable Sites.
2. Create a page, and copy the login widget code to the page.
3. Create a site, and specify the page that you created as the home page for the site.