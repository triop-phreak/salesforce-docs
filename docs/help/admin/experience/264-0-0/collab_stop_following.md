---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a493273979af6258e9807ec99ef69bef6b6e64b7a431a922d2f74141eaff4469
title: Automatically Follow the Records That You Create
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/collab_stop_following.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.collab_stop_following.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8abcadc8adc23c1bfa8d16120ed3d7533a6905342ab1857397c45fcf984a5764
description: When you follow a record, information about updates to tracked record fields are sent to your What I Follow feed in Chatter.
products:
  - Experiences
release: "264"
---
# Automatically Follow the Records That You Create

When you follow a record, information about updates to tracked record fields are sent to your What I Follow feed in Chatter.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Contact Manager</strong>, <strong>Developer</strong>, and <strong>Database.com</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d40572e83">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d40572e83 ">To view a record:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40572e83 ">Read on the record</td>

          </tr>
        </tbody>
      </table>

By default, you don’t automatically follow the records that you create. If you want to automatically follow such records, you can enable auto-follow in your Chatter Settings.

1. To open your personal settings, click your profile image at the top of the page, and then click **Settings**.
2. Enter My Feeds in the Quick Find box, then click **My Feeds**.
3. Select Automatically follow records that I create.
4. Click **Save**.

Consider the following tips for auto-following records:

- By default, when you create a child record, the owner of the parent record becomes the owner of the child record. But, despite your **Automatically follow** setting, you don’t automatically follow the child record. You must follow the child explicitly, even when you’re the owner of the parent.
- The Account Owner record field is updated to change the account owner. The new account owner follows the account automatically only if the Account Owner field is feed-tracked and the new account owner has auto-follow enabled.
- If a workflow changes the Account Owner field while the record is created, the user who created the record doesn’t automatically follow the account.
    
    Consider the following scenario. You’re creating a record. Saving the record starts a workflow that immediately reassigns the Account Owner field to another user and then saves the record. The workflow changes the Account Owner field before the record is saved. So, you don’t follow the record automatically because you never were the record owner, even though you technically created the record.

#### See Also

- [View Record Feeds](https://help.salesforce.com/s/articleView?id=experience.collab_viewing_record_updates.htm&release=264.0.0&type=5 "View the Chatter feed associated with a record you follow to see updates about the record.")
- [Record Recommendations](https://help.salesforce.com/s/articleView?id=experience.collab_record_recommendations.htm&release=264.0.0&type=5 "Following records helps keep you up-to-date on important changes to accounts, contacts, opportunities, and more.")