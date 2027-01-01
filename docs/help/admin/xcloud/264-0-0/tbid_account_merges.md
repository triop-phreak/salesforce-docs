---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b98a1e403d5ac2e05d29f3c1a161a495a53fff162097c0728621e6ad94d8b263
title: Trailblazer Account Merges
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/tbid_account_merges.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.tbid_account_merges.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cb9e930708ca03b0489470db775e64dbb0ed4254f68b6aca0f2509a08ba409af
description: Some actions trigger a Trailblazer account merge, combining activity from multiple accounts into one. You can choose to manually merge two or more accounts.
products:
  - Cross Cloud
release: "264"
---
# Trailblazer Account Merges

Some actions trigger a Trailblazer account merge, combining activity from multiple accounts into one. You can choose to manually merge two or more accounts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-trailblazer_identity-264-0-0-production-enus/2aa434f6-b0cb-4897-96e6-78c76422908c/images/icon_note.png)

Note A Trailblazer account is available to AppExchange, Commerce Cloud Developer Center, Events, IdeaExchange, Salesforce Help, Salesforce+, Trailblazer Community, Trailhead users, and Partner Community.

## Self-Service Account Merges

If you have two or more Salesforce-related identities and want to combine them into one, you can perform a self-service account merge.

When merging multiple accounts, Trailblazer combines:

A self-service account merge doesn’t use or deploy any permissions sets, profiles, or other security settings from the connected Salesforce instance. A merge doesn’t allow access to any of the data or metadata stored in Salesforce.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-trailblazer_identity-264-0-0-production-enus/2aa434f6-b0cb-4897-96e6-78c76422908c/images/icon_important.png)

Important A merge is irreversible and accounts can’t be separated after they’re merged. If your accounts were merged but your account details aren’t correct, refresh your browser. Still not working? Submit a case.

## Tips for Working with Many Salesforce Accounts

The number of Salesforce accounts that a Trailblazer interacts with varies by role. Some Trailblazers interact with only one or a few Salesforce accounts. For example, they have a personal account for Trailhead challenges and another for their workplace. Other Trailblazers interact with many Salesforce accounts. For example, they perform Salesforce consulting work and log in to multiple orgs on behalf of clients each day. In the latter scenario, visiting sites that use a Trailblazer account, such as visiting AppExchange to install a package, can result in regular account merge requests. Account merges add your Salesforce account as a login method to your Trailblazer account. Data in each Salesforce account remains separate. Over time, a Trailblazer profile can accumulate many unwanted or infrequently used Salesforce accounts.

If you interact with many Salesforce accounts for your job, visit your Trailblazer profile periodically and delete the accounts that you don’t use often. Your profile’s connected Salesforce accounts appear on your Trailblazer profile settings page.

![The Salesforce Accounts section of Astro's Trailblazer profile with the Disconnect button highlighted for an account.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-trailblazer_identity-264-0-0-production-enus/2aa434f6-b0cb-4897-96e6-78c76422908c/trailblazer_identity/images/tbid_many_accounts.png)

#### See Also

- [_Salesforce Help—Trailblazer and Multi-Org Experience_](https://help.salesforce.com/articleView?id=000352776&type=1&mode=1&language=en_US)
- [_Salesforce Help—Trailblazer Recovery Accounts_](https://help.salesforce.com/articleView?id=tbid_recovery_account.htm&language=en_US)
- [_Salesforce Help—Set Up a Trailblazer Recovery Account_](https://help.salesforce.com/articleView?id=set_up_tbid_recovery_account.htm&language=en_US)

## Merge Trailblazer Accounts

To combine two separate Salesforce-related accounts into one Trailblazer account, you can perform a self-service account merge.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-trailblazer_identity-264-0-0-production-enus/2aa434f6-b0cb-4897-96e6-78c76422908c/images/icon_note.png)

Note A Trailblazer account is available to AppExchange, Commerce Cloud Developer Center, Events, IdeaExchange, Salesforce Help, Salesforce+, Trailblazer Community, Trailhead users, and Partner Community.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-trailblazer_identity-264-0-0-production-enus/2aa434f6-b0cb-4897-96e6-78c76422908c/images/icon_important.png)

Important A merge is irreversible, and accounts can’t be separated after they’re merged.

Before you begin, identify which account is primary and which is secondary. Your primary account is the one you want all the activity data (like badges, activity history, and votes) to appear in. All activity data from the secondary account moves to the primary account, excluding duplicate data. If your secondary account has other login identities associated with it—like a Salesforce, social, or email account—they’re merged, as well. Merging is an irreversible process—you don’t have access to your secondary account after the merge.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-trailblazer_identity-264-0-0-production-enus/2aa434f6-b0cb-4897-96e6-78c76422908c/images/icon_note.png)

Note You no longer need to merge or link a secondary Webassessor account to your primary Trailhead account to see your certifications. Registration data is available [here](https://trailheadacademy.salesforce.com/home) for exams taken in Webassessor. This applies to Accredited Professional, MuleSoft, Slack, and Tableau exams.

To merge your accounts:

1. Log in to Trailblazer with your primary account.
2. Click your profile image in the top-right corner and select **Settings** from the dropdown.
3. Click **Connect an Account**, and log in with your secondary account.
4. Complete the merge.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-trailblazer_identity-264-0-0-production-enus/2aa434f6-b0cb-4897-96e6-78c76422908c/images/icon_example.png)

Example

![Accounts being merged](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-trailblazer_identity-264-0-0-production-enus/2aa434f6-b0cb-4897-96e6-78c76422908c/trailblazer_identity/images/tbid_connect_account.png)

You’re all done!

If your accounts were merged but your account details aren’t correct, refresh your browser. Still not working? Contact Customer Support.

#### See Also

- [_Salesforce Help—Trailblazer Recovery Accounts_](https://help.salesforce.com/articleView?id=tbid_recovery_account.htm&language=en_US)
- [_Salesforce Help—Set Up a Trailblazer Recovery Account_](https://help.salesforce.com/articleView?id=set_up_tbid_recovery_account.htm&language=en_US)