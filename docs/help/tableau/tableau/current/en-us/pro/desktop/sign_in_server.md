---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1a491cce8747e71f5b6f8abbbccbd44141f48236bb6178b4b79a06934e242c17
title: Sign in to Tableau Server or Online
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/pro/desktop/sign_in_server.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-us/sign_in_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d332ad58c69d6f947d372dcffb342229025faf37651339c0330a9ff01f00eee2
description: Sign in to Tableau Server or Tableau Cloud from Tableau Desktop.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
---
[Skip to main content](#main-content)

# Sign in to Tableau Server or Tableau Cloud from Tableau Desktop

To access content on Tableau Server or Tableau Cloud, you must sign in.

**Note:** You cannot use Tableau Desktop Free Edition to sign into Tableau Server or Tableau Cloud. For more information about Free Edition, see [Tableau Desktop Public Edition, Free Edition, and Professional Edition Feature Comparison](https://help.tableau.com/current/pro/desktop/en-us/desktop_comparison.htm "Link to Help topic about Desktop editions").

## Sign in from Tableau Desktop

> [!TIP]
> 
> The **Server** menu applies to both Tableau Cloud and Tableau Server.

### Sign in to Tableau Cloud from Tableau Desktop

1. In Tableau Desktop, select **Server** > **Sign In**. Click **Tableau Cloud** in the bottom left corner.
    
    ![A Tableau Server sign-in window with fields for server address, username, and password. The Quick Connect dropdown menu is open and the server address is highlighted.](/tableau/current/en-us/pro/desktop/en-us/Img/online_quickconnect.png)
2. If your site is set up to use Tableau authentication, enter your user name (email address) and password you use for Tableau Cloud, and then click Sign In.
    
    If multi-factor authentication (MFA) is enabled with Tableau authentication, you are prompted to verify your identity using the verification you selected during the MFA registration process. After verifying your identity, you are redirected to your site.
    
    **Notes:** 
    
    - If you are signing in to Tableau Cloud or registering for MFA for the first time, see [Register for multi-factor authentication](https://help.tableau.com/current/online/en-us/to_signin.htm#mfa_register_user).
    - You must be running Tableau Desktop 2021.1 and later to use MFA with Tableau authentication.
    - You can't sign in to Tableau Cloud Manager (TCM) from Tableau Desktop.
3. If you have access to multiple sites, select the one you want to use.
    
    ![A Tableau Cloud sign-in page with a username, a dropdown menu for site selection, and a sign-in button.](/tableau/current/en-us/pro/desktop/en-us/Img/online_signin.png)

### Sign in to Tableau Server from Tableau Desktop

1. In Tableau Desktop, select Server > Sign In. Enter the name or address of your Tableau server, and then click Connect.
    
    ![Tableau Server Sign In window with a server address field, a connect button, and a cancel button](/tableau/current/en-us/pro/desktop/en-us/Img/desktopserversignin.png)
2. Do one of the following, which depends on if your Tableau Server is configured for [identity pools](https://help.tableau.com/current/server-linux/en-us/identity_pools.htm):
    
    - Enter your user name and password, and then click Sign In. If you have access to multiple sites, select the one you want to use. You can also enter the name of the site and search for it.
        
        ![The Tableau sign-in screen with fields for username and password.](/tableau/current/en-us/pro/desktop/en-us/Img/idpools_no_landing_page.png)
    - On the Tableau Server landing page, select the sign-in option that applies to you, enter your user name and password, and then click Sign In.
        
        ![The Tableau sign-in landing page with separate options for general contractors and consultants to sign in.](/tableau/current/en-us/pro/desktop/en-us/Img/idpools_landing_page.png)

## Automatically keep Tableau Desktop connected to Tableau Cloud or Tableau Server

When you connect to Tableau Cloud or Tableau Server, Tableau Desktop keeps you signed in from session to session if you don't sign out. Next time you launch Tableau Desktop, you are automatically signed in to your most recent connection. You can easily switch to other available server and site connections.

You can see the server and site you are signed into, as well as who you are signed in as, in two places:

- The **Server** menu shows the server and site that you are signed in to. Sign out (username) shows who you are signed in as.
    
    ![A Tableau Server menu displaying options to open a workbook, publish data, sign out, and more. The menu also shows the user's current login status.](/tableau/current/en-us/pro/desktop/en-us/Img/qs_connecteddesktop_2.png)
- The status bar also provides this information. Hover over the username to see the current server and site.

### Switch servers, switch sites

To switch servers, on the Server menu, click Sign in to another server, and then enter the server name and your sign-in credentials.

If you have access to multiple sites, on the Server menu, click Sign in to another site. This option is only available for Tableau Server sites.

![A window displays a user signed in to a Tableau server, offering the options to sign in to another server or to sign out.](/tableau/current/en-us/pro/desktop/en-us/Img/qs_connecteddesktop_3.png)

### Sign out or clear all saved connections

When you sign in to a server and site, Tableau Desktop stores your credentials in a secure token that remembers your connection. After this token is in place, you can access the server directly, without having to sign in.

Click Server > Sign out to clear your sign-in credentials for the current connection. To remove all of your existing server connections, click Help > Settings and performance > Clear saved server sign-ins.

![A menu displaying choices to clear saved server sign-ins and disable automatic product updates.](/tableau/current/en-us/pro/desktop/en-us/Img/qs_connecteddesktop_4.png)

If you never want server sign-ins to be saved, a Tableau Server administrator can change the server settings to disallow connected clients. Be aware that this setting also affects other Tableau clients like Tableau Mobile. For more information, see [Authentication for Connected Devices](https://help.tableau.com/current/server/en-us/help.htm#devices_connected_credentials.htm) in the Tableau Server Help.

### Troubleshooting

#### Server's certificate is not trusted error

When signing in to Tableau Cloud from Tableau Desktop using Tableau credentials (TableauID), the following error might occur:

"_Server's certificate is not trusted._"

This issue can occur when the local network is not configured to allow access to the required Tableau Cloud domains. To resolve this issue, contact your site admin to configure the network to allow the required domains for Tableau Cloud browser access. For a complete list of necessary domains, see [Required Addresses, Proxies, and Ports](https://help.tableau.com/current/desktopdeploy/en-us/desktop_deploy_proxy.htm) in the Tableau Desktop and Tableau Prep Deployment Guide.

## Switch user accounts from Tableau Desktop (Kerberos authentication only)

If your organization uses Tableau Desktop with Kerberos authentication and it doesn't succeed, you're prompted to provide a user name and password. To sign in as a different user for testing purposes, complete these steps:

1. On the Server menu, select Switch User.
    
    ![Tableau Server menu with Switch User option highlighted.](/tableau/current/en-us/pro/desktop/en-us/Img/examples_tableauserver5.png)
2. In the Tableau Server Sign In dialog box, provide the new user name and password.

To later sign in using your normal credentials, select Server > **Switch to Self**.

![Tableau Server menu with Switch to Self option highlighted.](/tableau/current/en-us/pro/desktop/en-us/Img/examples_tableauserver4.png)

## Sign in to Tableau Cloud or Tableau Server directly

How you access your Tableau Cloud or Tableau Server site from a browser can vary based on your organization's setup. You might need to go to the URL for your site or server (such as online.tableau.com or https://mytableauserver) or you may have a single sign on service.

### Sign in with another user account in a browser

If you are signed in to the wrong account, you can switch to another one.

1. Click Sign Out on the user menu in the upper-right corner of the page.
    
    ![Sign out option](/tableau/current/en-us/pro/desktop/en-us/Img/useracct_menus.png)
    
    **Note:** If you do not see a Sign Out command on the Tableau Server user menu, you must use the sign-out interface provided by your organization's external identity provider (IdP). For more information, contact your administrator.
2. Type your user name and password, and then click Sign In
    
    ![The Tableau login screen.](/tableau/current/en-us/pro/desktop/en-us/Img/sign_in.png)

### Sign in to a specific site in a browser (Tableau Server only)

If you are a member of multiple sites, you're prompted to select one when you sign in to the server. Either click a visible site name or search for a name to select from a list of matching sites.

![Tableau site search.](/tableau/current/en-us/pro/desktop/en-us/Img/site_login_1.png)

The name of the current site is displayed on the site picker.

![Site name displayed in site menu](/tableau/current/en-us/pro/desktop/en-us/Img/site_menu_user_ex.png)