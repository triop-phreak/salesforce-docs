---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0098f30c32f912838bca99a54542fc53a9e2076da457972653e3603fbfb3a1a8
title: Allow Saved Access Tokens
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server/allow_saved_tokens.md
canonical_url: https://help.tableau.com/current/server/en-us/allow_saved_tokens.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3e820b8dd5068a294a8d4be3b2d0db98a095b27eb953536422ddea58ba58ef40
description: Enable users to save OAuth credentials for data sources, or manage stored credentials centrally.
---
[Skip to main content](#main-content)

# Allow Saved Access Tokens

After you configure Tableau Server for OAuth, you can decide to allow users to manage their own OAuth credentials, or you want to manage them centrally. If you want users to manage their own, you need to enable user profile settings from the server.

**Note:** If you haven’t yet configured your server to enable OAuth data connections, see the related topics listed below.

**Note**: Single use refresh tokens are not supported for OAuth connections to Tableau at this time. In most cases, you can set up your identity provider (such as Okta or Redshift IDC) to use rolling refresh tokens instead. For more information, see your provider’s OAuth documentation.

1. Sign in to Tableau Server as a server administrator.
2. **Single-site**: Click Settings \> General.
    
    **Multisite**: In the site menu, click **Manage. All Sites** and then click Settings \> General.
3. In the Saved Credentials for Data Sources section, select the following:
    
    - Let users save passwords for data sources (allows users to save their individual credentials with data sources).
    - Let users save OAuth access tokens for data sources
    
    ![](/tableau/current/en-us/server/en-us/Img/allow_saved_tokens.png)
4. Click Save.

After you select these check boxes, users will see a Manage Credentials section in their profile settings, where they can add access tokens for OAuth data connections.

![](/tableau/current/en-us/server/en-us/Img/allow_saved_tokens3.png)

## Managing credentials centrally

Server administrators alternatively can manage OAuth credentials centrally. This can work well, for example, if multiple users work from the same data, and you have a dedicated user account for your data provider.

To manage credentials centrally, you do the following:

- Clear the check boxes described in the preceding procedure.
- Edit connection information as data sources are published.
    
    When you edit the connection, you embed credentials that use an OAuth access token instead of an individual’s user name and password.

When the settings for saving passwords and access tokens aren’t enabled, the Manage Credentials section is excluded from users’ profile settings.

## Forward proxy for OAuth authentication

For more information about setting up a forward proxy with OAuth authentication for Tableau Server (Windows only), see [Configure a Forward Proxy for OAuth Authentication](https://help.tableau.com/current/pro/desktop/en-us/config_proxy_oauth.htm#server) in the Tableau Help.

## See also

[Set up OAuth for Google](https://help.tableau.com/current/server/en-us/config_oauth_google.htm)

[Change Salesforce.com OAuth to Saved Credentials](https://help.tableau.com/current/server/en-us/config_oauth_sfdc.htm)

[Configure OAuth for Snowflake Connections on Tableau Server](https://help.tableau.com/current/server/en-us/config_oauth_snowflake.htm)

[Set Up OAuth for Intuit QuickBooks Online](https://help.tableau.com/current/server/en-us/config_oauth_qbo.htm)