---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 606d1005d9304d4ef691f580076e34398c5c993bf8309fae121c0254c36fbf33
title: Manage Salesforce Sites Login and Registration Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/sites_login_and_registration_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.sites_login_and_registration_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ce21443c0d5f8a61e87320b6654676668fc8341547acbbfc799f57dec8873ce9
description: Let users register for and log in to your portal from your public Salesforce Site. For example, users browsing through an ideas site can register and login directly from that site. Then, as authenticated users, those users can vote, add comments, and participate in the ideas community. When users successfully log in, they leave the public site and enter the associated portal seamlessly.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Manage Salesforce Sites Login and Registration Settings

Let users register for and log in to your portal from your public Salesforce Site. For example, users browsing through an ideas site can register and login directly from that site. Then, as authenticated users, those users can vote, add comments, and participate in the ideas community. When users successfully log in, they leave the public site and enter the associated portal seamlessly.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d28521e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28521e72 ">To create and edit Salesforce Sites:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28521e72 ">
              <p>Customize Application</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Create and Set Up
                Experiences</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note Only Customer Portals can be used for self-registration. Partner portals do not support self-registration.

The Authenticated Website high-volume portal user license is specifically designed to be used with Salesforce sites. Because it's designed for high volumes, it should be a cost-effective option to use with Salesforce sites.

Salesforce Sites provides built-in registration and login logic. Default Lightning Platform-branded Visualforce pages are associated with registration, login, forgot password, and password changes. You can modify these pages or replace them with your own.

The following login and registration pages are provided by default:

 
| Page Name | Description |
| --- | --- |
| SiteLogin | Default login page. Used to log users in to the associated portal from your Salesforce Site. |
| SiteRegister | Default registration page. Used to register new users for the associated Customer Portal from your Salesforce Site. |
| SiteRegisterConfirm | Default registration confirmation page. The page that users see on successful registration to the associated Customer Portal. |

The built-in login process:

- Checks to see whether the site is enabled for logins
- Checks to see whether the user is a valid user for the site
- Allows users to reset expired passwords

The built-in registration process:

- Checks new user information against existing users for the Customer Portal associated with the site
- Checks to see if a contact already exists for the new user
- If a contact doesn’t already exist, create one and associate it with the account for the site.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_important.png)
    
    Important When you associate a contact with a the account for the site, you must update the SiteRegisterController with the Account ID.
- Enables the Customer Portal for the new user and sends an email confirmation message
- Optionally, allows users to create passwords on the registration page, avoiding the standard email confirmation process

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note To create and enable a person account as a Customer Portal user, use the `createPersonAccountPortalUser` Apex method. To create a person account using either the default record type defined on the guest user's profile or a specified record type, use `createPersonAccountPortalUser`, then enable the person account for the site's portal. Person Accounts can only be enabled as high-volume portal users.

1. After you associate a contact with your site for the built-in registration process, update the SiteRegisterController with the Account ID.
    1. From Setup, in the Quick Find box, enter Apex Classes, and then select **Apex Classes**.
    2. Click **Edit** next to SiteRegisterController.
    3. Find the `private static Id PORTAL_ACCOUNT_ID = '<Account_ID>';` line and insert the ID for the account that you want to associate with new users.
        
        The line should look similar to this:
        
        ```java
        private static Id PORTAL_ACCOUNT_ID = '001DoooooolQpyk';
        ```
    4. Save your changes.
2. Enable public login and registration for your portal.
    1. From Setup, in the Quick Find box, enter Sites, and then select **Sites**.
    2. Click the name of the site.
    3. Click **Login Settings**.
    4. Click **Edit**.
    5. From the Enable Login For list, select a portal to associate with your site. The portal you choose must have the Login Enabled option selected. For Customer Portals, you must also select the Self-Registration Enabled option. Salesforce Sites leverages the following portal settings:
        
        - Logout URL is used if you want to take users to a specific page on logout. If this value is left blank, users are taken to the page specified in the Active Site Home Page field for your site.
        - Lost Password Template is used for the forgot password process.
        - Header, Footer, Logo, and Login Message are used for the look and feel on IdeasHome and AnswersHome pages.
        - For Customer Portals:
            - New User Template is used on self-registration if a password is not provided.
            - Default New User License, Default New User Role, and Default New User Profile are used for self-registration.
    6. Select a Change Password Page.
        
        A default page is provided, but you can select your own page instead, using the lookup field.
    7. To let authenticated users access standard Salesforce pages as allowed by their access controls, select **Allow Access to Standard Salesforce Pages**.
        
        This setting is enabled by default. If this setting is disabled, authenticated users can’t access standard Salesforce pages, even if their access controls allow it.
    8. The Secure Web Address field shows the unique Salesforce Sites URL for this site when using SSL.
    9. Save your work.

You can also enable Sites to use your identity provider for single sign-on.

#### See Also

- [Configure Salesforce Sites](https://help.salesforce.com/s/articleView?id=platform.sites_configuring_sites.htm&release=264.0.0&type=5 "After you create your site, configure public access and login settings, then activate the site. Optionally, you can also create a syndication feed for your site, and assign error pages for standard errors.")