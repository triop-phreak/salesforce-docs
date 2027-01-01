---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: daf7d48854eea29274e45b8b6ed7d1075b9b4ec14edfa9618c834a3b9e288251
title: Configure SAML SSO Between Salesforce Orgs or Experience Cloud Sites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sso_between_multiple_orgs.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sso_between_multiple_orgs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bca20b82a9cf6750c14f589e9ce844ab75cca9aa8665571db2c435c3ab26de16
description: If your company deploys more than one Salesforce org or Experience Cloud site, set up SAML single sign-on (SSO) so users can easily move between them. In this SSO configuration, a single org or site acting as the identity provider authenticates users for one or more orgs or sites in the service provider role. Users can log in to all orgs or sites with a single set of credentials.
products:
  - Security
release: "264"
---
# Configure SAML SSO Between Salesforce Orgs or Experience Cloud Sites

If your company deploys more than one Salesforce org or Experience Cloud site, set up SAML single sign-on (SSO) so users can easily move between them. In this SSO configuration, a single org or site acting as the identity provider authenticates users for one or more orgs or sites in the service provider role. Users can log in to all orgs or sites with a single set of credentials.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Federated Authentication is available in: <strong>All</strong> Editions
              </p>
              <p>Delegated Authentication is available in: <strong>Professional</strong>,
                <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and
                <strong>Database.com</strong> Editions
              </p>
              <p style="margin-bottom:0;">Authentication Providers are available in: <strong>Professional</strong>,
                <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong>
                Editions
              </p>
            </td>

          </tr>
        </tbody>
      </table>

Configuring SSO between an org and a site is largely the same as configuring SSO across orgs, with a few small differences in endpoint URLs that point to sites.

SSO across multiple service providers uses hub-and-spoke architecture. The identity provider is the authentication hub at the center. The identity provider validates credentials and asserts the user's identity to the spokes—the orgs or sites that are the service providers.

![Hub-and-spoke architecture for SSO between multiple orgs](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/security/images/sso/sso_multi_org_architecture.png)

Salesforce supports identity provider-initiated and service provider-initiated logins. For more information, see [SAML Single Sign-On Flows](https://help.salesforce.com/s/articleView?id=xcloud.identity_provider_about.htm&release=264.0.0&type=5 "When you set up single sign-on (SSO) with Security Assertion Markup Language (SAML), you can initiate login from the service provider or the identity provider. Service provider-initiated login and identity provider-initiated login use different flows, but both result in the user being logged in to the service provider.").

To configure SSO between multiple Salesforce service providers, follow these high-level steps.

- Set up a Salesforce identity provider.
- Set up one or more Salesforce service providers.
- In the identity provider, integrate your service providers as connected apps.
- Test the SSO connection.

## Set Up Your Salesforce Identity Provider

Configure an org or site as an identity provider to act as your authentication hub. To enable a site as an identity provider, complete these steps in the org where the site is set up.

1. From [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **Identity Provider**.
2. Click **Enable Identity Provider**.
3. Select a certificate that the identity provider and service provider can use to trust each other. Salesforce automatically creates a self-signed certificate when you enable your org as an identity provider. To create your own certificate, select **Create a new certificate**.
4. Save your certificate. If you changed your certificate, click **OK** to accept the warning message.
5. On the Identity Provider page, click **Download Certificate**. Use it when you set up your service provider.
6. Get SAML metadata to share with the service provider. Use this metadata when you configure SAML settings in the service provider. This step is different for orgs and sites.
    - If your identity provider is an org, click **Download Metadata** to get the metadata in an XML file. To get a URL that references an XML metadata file, copy the Salesforce Identity URL listed under SAML Metadata Discovery Endpoints.
    - If your identity provider is a site, copy the Experience Cloud Site Identity URL under SAML Metadata Discovery Endpoints.

## Set Up Your Salesforce Service Providers

Configure your service provider orgs or sites—the spokes that rely on your authentication hub. Complete these steps in the service provider org or the org where your service provider site is enabled.

1. From [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **Single Sign-On Settings**.
2. Click **Edit**.
3. To see SAML SSO settings, select **SAML Enabled**, and save the change.
4. Under SAML Single Sign-On Settings, click the appropriate button to create a configuration.
    
    1. If you downloaded an XML metadata file from the identity provider, click **New from Metadata File**. Upload the metadata file that you saved and click **Create**. This option uses the metadata from the XML file to complete SSO settings.
    2. If you copied the Salesforce Identity URL or the Experience Cloud Site Identity URL from the identity provider, click **New from Metadata URL**. Paste the URL and click **Create**. This option reads the XML file at the Salesforce Identity URL and uses it to complete SSO settings.
    
    The metadata options fill in the required SAML settings, including the Issuer, Entity ID, and Identity Provider Login URL fields.
5. For Identity Provider Certificate, upload the certificate you downloaded earlier from the identity provider.
6. For SAML Identity Type, select **Assertion contains the Federation ID from the User object**.
7. Save your settings. Then, from the Single Sign-On Settings pages, copy and save the Entity ID. You share this value with the identity provider when you create a connected app.
8. From the same page, get the SAML login endpoint to share with the identity provider. This step is different for orgs and sites.
    1. To configure your org as a service provider, copy the Login URL under Your Organization.
    2. To configure your site as a service provider, click the dropdown arrow next to For Communities. Your site's SAML endpoints appear. Copy the Login URL for your site.
9. In the service provider, add the identity provider as an authentication service.
    1. From [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **My Domain**.
    2. Under Authentication Configuration, click **Edit**.
    3. Select the authentication service for your identity provider.
        
        ![The Authentication Configuration page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/security/images/sso/sso_authentication_configuration.png)
        
        To prevent users from logging in directly to the service provider, deselect **Login Form**. When users go to the service provider Login URL, they're redirected to the identity provider to log in.
        
        To give users the option to log in directly to the service provider, select **Login Form** and your identity provider. With both of these options selected, your identity provider appears as a login option on the service provider's login page. Users can decide whether to log in to the service provider directly or log in with SSO.
        
        ![The login form](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/security/images/sso/sso_login_form.png)
10. To define your other orgs as service providers, repeat these steps. Use the SAML metadata from your identity provider to complete SSO settings for your service providers.

## Integrate Service Providers as Connected Apps

To define the service provider to the identity provider, create a connected app in the identity provider.

1. From [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US) in the identity provider, use the Quick Find box to find and select **Settings** in the External Client App section.
2. Turn on **Allow creation of connected apps**, if it's off.
3. Click **New Connected App**.
4. Complete the connected app's [basic information](https://help.salesforce.com/articleView?id=xcloud.connected_app_create_basics.htm&type=5&language=en_US).
5. Under Web App settings, select **Enable SAML**. Remember the Entity ID and Login URL values that you saved when you configured your service provider? You need them now to complete the connected app settings.
    1. For **Entity ID**, paste the Entity ID from the service provider.
    2. For the **ACS URL**, paste the Login URL for the org or site.
    3. For **Subject Type**, select Federation ID.
6. Save the settings.
7. To give your users access to this service provider, click **Manage** on the connected apps page. Select **Manage Profiles** or **Manage Permission Sets** and add the profiles or permission sets you want to access the service provider. For more information on profiles and permission sets, see [Manage Data Access](https://help.salesforce.com/articleView?id=security_data_access_mgmt.htm&language=en_US) and [Manage Other Access Settings for a Connected App](https://help.salesforce.com/articleView?id=xcloud.connected_app_manage_additional_settings.htm&type=5&language=en_US).
8. Each service provider needs its own connected app in the identity provider. To define your other service providers, repeat these steps.

## Test the SSO Connection

Map a test user from the identity provider to the service provider and confirm that the test user can log in with SSO.

1. In the identity provider, create a test user.
    1. From [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **Users**.
    2. Click **New User**.
    3. Complete the test user's basic information and assign the user a profile that can access the service provider.
    4. Under Single Sign On Information, enter a unique Federation ID. The Federation ID can be any value. For more information on identifying and mapping users, see [Map Salesforce Users to the SAML Service Provider](https://help.salesforce.com/s/articleView?id=xcloud.service_provider_map_users.htm&release=264.0.0&type=5 "To ensure that your SAML service provider can recognize Salesforce users when they log in with single sign-on (SSO), update user information in Salesforce. Provide user identifiers that the service provider recognizes.").
    5. Save the settings.
2. In the service provider, create the same test user. To bind the users together, use the same Federation ID that you entered for the test user in the identity provider.
3. In an incognito browser, enter the My Domain URL for the identity provider.
4. Log in to the identity provider as the test user.
5. In a new incognito browser tab, enter the My Domain URL for the service provider.

If SSO is successful, you're redirected to the identity provider. Because you're already authenticated, you're then redirected back to the service provider and logged in.