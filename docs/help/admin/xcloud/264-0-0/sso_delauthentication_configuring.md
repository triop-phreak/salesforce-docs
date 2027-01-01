---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2a61e7007db1d815abc7fdc1a5f8ab380858028b74f1a52c7ed4984328d7b258
title: Configure Salesforce for Delegated Authentication
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sso_delauthentication_configuring.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sso_delauthentication_configuring.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d080b006fc5252a2135cf4e9639831e76897841f8c47b14505c89348536c74c7
description: Set up delegated authentication for your Salesforce org so users can log in with credentials managed by an external authentication service. To configure Salesforce for delegated authentication, wrap your authentication method in a web service that Salesforce can consume. Then, use permissions to determine whether users log in with delegated authentication or with a Salesforce-managed password.
products:
  - Security
release: "264"
---
# Configure Salesforce for Delegated Authentication

Set up delegated authentication for your Salesforce org so users can log in with credentials managed by an external authentication service. To configure Salesforce for delegated authentication, wrap your authentication method in a web service that Salesforce can consume. Then, use permissions to determine whether users log in with delegated authentication or with a Salesforce-managed password.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Database.com</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d100822e75">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d100822e75 ">To view the settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d100822e75 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d100822e75 ">To edit the settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d100822e75 ">
              <p>Customize Application </p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;">Modify All Data</p>
            </td>

          </tr>
        </tbody>
      </table>

Here’s the general process you use to set up delegated authentication:

- Enable delegated authentication for your org.
- Build your web service.
- Specify your delegated authentication gateway URL.
- Enable permissions.
- (Optional) Record login attempts.

#### See Also

- [Single Sign-On](https://help.salesforce.com/s/articleView?id=xcloud.sso_about.htm&release=264.0.0&type=5 "Single sign-on (SSO) is an authentication method that enables users to access multiple applications with one login and one set of credentials. For example, after users log in to your org, they can automatically access all apps from the App Launcher. You can set up your Salesforce org to trust a third-party identity provider to authenticate users. Or you can configure a third-party app to rely on your org for authentication.")
- [Delegated Authentication](https://help.salesforce.com/s/articleView?id=xcloud.sso_delauthentication.htm&release=264.0.0&type=5 "Delegated authentication is similar to single sign-on (SSO), but it offers a slightly different experience to users. With delegated authentication, one system relies on another system to validate user credentials. For example, you can configure your Salesforce org to rely on a Lightweight Directory Access Protocol (LDAP) server to validate credentials. Both SSO and delegated authentication enable users to log in to multiple apps with one set of credentials. However, with delegated authentication, users must log in to each app separately.")

## Enable Delegated Authentication for Your Org

1. From [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **Single Sign-On Settings**.
2. Click **Edit**.
3. Select **Disable login with Salesforce credentials**.

## Build Your Web Service

1. In Salesforce, download the Delegated Authentication Web Services Description Language (WSDL) file.
    
    1. From [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **API**.
    2. Click **Download Delegated Authentication WSDL**.
    
    The WSDL file describes the delegated authentication web service. Use the WSDL file to generate a server-side stub to which to add your delegated authentication implementation. For example, in the WSDL2Java tool from Apache Axis, use the `--server-side` switch. With the .NET wsdl.exe tool, use the `/server` switch.
2. Add a link to your corporate intranet or other internal site. This link takes the user’s credentials after they’re validated and passes them through an HTTP POST to the Salesforce login page.
    
    Salesforce only uses the password field to pass it back to your company. To avoid passing your corporate passwords to or from Salesforce, pass another authentication token instead, such as a Kerberos ticket.
    
    When the Salesforce server passes the credentials back to you in the `Authenticate` message, verify them. Then the user can access your org.

## Specify Your Delegated Authentication Gateway URL

1. From [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **Single Sign-On Settings**.
2. Click **Edit**.
3. Enter the URL for the Delegated Gateway URL.

For security reasons, Salesforce restricts outbound posts to any of the following.

- 80, which accepts only HTTP connections
- 443, which accepts only HTTPS connections
- 1024–66535, which accepts HTTP or HTTPS connections

## Enable Permissions

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_important.png)

Important If you enable delegated authentication, API and desktop client users can log in to Salesforce, unless they try to log in from outside a restricted IP range. Also, the SSO authority usually handles login lockout policies for users with the Is Single Sign-On Enabled permission. However, if the security token is enabled, your org’s login lockout settings determine how many times users can try to log in with an invalid security token.

Enable the Is Single Sign-On Enabled permission for all the users you want to use delegated authentication. See [User Permissions and Access](https://help.salesforce.com/articleView?id=permissions_about_users_access.htm&language=en_US).

## (Optional) Force Callouts to the Delegated Authentication Endpoint

1. From [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **Single Sign-On Settings**.
2. Click **Edit**.
3. Select **Force Delegated Authentication Callout**.
    
    This setting forces a callout to the delegated authentication endpoint with all login attempts, even attempts that fail within Salesforce due to restrictions.