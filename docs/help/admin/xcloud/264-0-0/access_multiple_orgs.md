---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b398874e9c4c56b0be08e59afbf5a9832bcbe524ad84adeeab3c813688941f27
title: Log In with an Email Address Associated with Multiple Accounts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/access_multiple_orgs.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.access_multiple_orgs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d035c944a69df60dfd492c5554637dfa805967eb1d3d7d819f6fe8b50006b516
description: Confirm your email address with a verification code, choose the Salesforce user account, and log in.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Log In with an Email Address Associated with Multiple Accounts

Confirm your email address with a verification code, choose the Salesforce user account, and log in.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

If you have access to more than one Salesforce user account, we send an email with a code to verify your address. This step maintains the security of your Salesforce accounts and makes sure that only users with access to the email account can view the list of Salesforce accounts. After you enter the verification code, a dashboard called the Environment Switcher opens. The Environment Switcher lists all the accounts that are associated with your email address. Select one to start the login process for that user account.

## Verify Your Email Address and Log In

Log in to one of the user accounts associated with your email address.

1. Open the Log In with Email page.
2. Enter your email address, and then click **Log In**.
    
    The Verify Your Identity page opens, and a verification code is sent in an email to the address that you entered.
3. Copy the verification code from the email, and enter it on the Verify Your Identity page.
    
    After your account is verified, the Environment Switcher opens with a tile for each of the Salesforce properties that you can access.
4. Use the filter to show only production or sandbox environments, or search for an account.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_note.png)
    
    Note Search the Environment Switcher to find a user account with the search box. From the moment you type, search starts delivering results. Any content you see in an Environment Switcher account tile is searchable. You can search for your user account by environment name, username, org type, or domain.
5. To log in to any Salesforce user account shown in the Environment Switcher, click the tile for the account.
    
    From that point, the login process is defined by your Salesforce admin. The process can require entering a password or logging in through a third-party identity provider.

### Rename a User Account Tile in Environment Switcher

The name at the top of each user account tile in the Environment Switcher shows the environment name. To customize the name, click the Edit icon.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_note.png)

Note The environment name on a user account tile in the Environment Switcher is generated from the Salesforce Organization Name. If you change the environment name on the tile, it doesn’t change the Organization Name for your org.

### Add an Account Tile to Your Favorites

Click the star icon in the account tile to add your most-used accounts to the Favorites section in Environment Switcher. The Favorites section is always at the top, so the accounts you add will be easy to access.

To remove an account tile from the Favorites, click the star icon again. The account tile moves back to the general section.