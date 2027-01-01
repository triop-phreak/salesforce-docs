---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6a0760c73d7717573dca93e4a0383dddc68bb72e8a4426db1163e8f18aacf865
title: Remove an Account from Salesforce Authenticator
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/salesforce_authenticator_remove_account.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.salesforce_authenticator_remove_account.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b755f818e420b3867200c4c776aa688c166046f0006f3d1475603ec6c7da26df
description: When you no longer want to use the app for multi-factor authentication (MFA) logins, or want to switch to a new device, remove your Salesforce account from the Salesforce Authenticator mobile app.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Remove an Account from Salesforce Authenticator

When you no longer want to use the app for multi-factor authentication (MFA) logins, or want to switch to a new device, remove your Salesforce account from the Salesforce Authenticator mobile app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Salesforce Authenticator setup available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Multi-factor authentication with Salesforce Authenticator available in: all editions</td></tr></tbody></table>

These steps are for users who want to disconnect Salesforce Authenticator from their Salesforce account. For admins who want to disconnect a user’s account, such as when a user loses the device running Salesforce Authenticator, see the admin instructions in [Disconnect Salesforce Authenticator from a User’s Account](https://help.salesforce.com/articleView?id=xcloud.disconnect_salesforce_authenticator_v2_or_later.htm&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_note.png)

Note Before you remove an account from the Salesforce Authenticator app on your mobile device, make sure that you have another MFA verification method available so that you don’t lose access to your Salesforce account.

If you’re disconnecting an account to switch to a new device, follow the steps to back up your Connected Accounts before proceeding.

1. Begin in a web browser, in your Salesforce account. From your personal settings, in the Quick Find box, enter Advanced User Details, then select **Advanced User Details**. No results? In the Quick Find box, enter Personal Information, then select **Personal Information**.
2. Find **App Registration: Salesforce Authenticator**, and click **Disconnect**.
3. Open the Salesforce Authenticator app on your mobile device.
4. In the app list of Connected Accounts, find the account you want to remove.
5. Swipe left on the account username.
6. Tap **Remove** or **Delete**, whichever appears.
    
    A confirmation dialog appears.
7. To confirm the removal of the account, tap **Remove**.

If Salesforce Authenticator was your only MFA verification method, you’re prompted to register another method the next time you log in to Salesforce.

#### See Also

- [Back Up Your Connected Accounts in the Salesforce Authenticator Mobile App](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_authenticator_backup.htm&release=264.0.0&type=5 "We recommend backing up your connected accounts in the Salesforce Authenticator mobile app. That way, if you change your device, your device gets lost or damaged, or you delete and reinstall the app, you can easily transfer your accounts.")
- [Disconnect Salesforce Authenticator from a User’s Account (Salesforce Orgs)](https://help.salesforce.com/s/articleView?id=xcloud.disconnect_salesforce_authenticator_v2_or_later.htm&type=5&language=en_US)