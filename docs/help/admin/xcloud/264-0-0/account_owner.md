---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dba95ae09de5e9192e7d63706a1b95de361e2530e89cfb139bcb3dca752e6498
title: Change a Record’s Owner
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/account_owner.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.account_owner.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2f13ac2861662f1ac794bc1e54c1a3d63151794dcfb8a0e5adcd9a70d838cc44
description: You can give ownership of a record to another user as long as that user has at least Read permission for the type of record being transferred.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Change a Record’s Owner

You can give ownership of a record to another user as long as that user has at least Read permission for the type of record being transferred.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Contact Manager</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d27990e83">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27990e83 ">To transfer single records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27990e83 ">Transfer Record</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_note.png)

Note To transfer ownership of a case, contact, or opportunity record, either:

- The new owner must already have at least read access to its associated parent account via sharing features.
- The user who is transferring the record must have the ability to share the associated parent account. The account owner, system administrators, users who are above the account owner in the role hierarchy, and users with the Modify All Records permission on accounts have this ability.

Otherwise, the ownership transfer can’t be completed.

1. On the record detail page, click the link to change the owner.
    
    If you don’t see the link, you don’t have permissions to change record ownership.
2. Enter or select a new owner. In organizations where the Salesforce Customer Portal or partner portal is enabled, you can filter the results that appear on the user lookup dialog. Select either a queue or group of users from the Owner or Assigned To drop-down list.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_note.png)
    
    Note
    
    - You can only enter or select users who have permission to own the record.
    - External users trying to edit record ownership can’t filter by user type.
3. To notify the new owner, select the Send Notification Email checkbox.
    
    The “From” email address displayed in the notification is your return email address set in your email settings.
    
    For cases in Professional, Enterprise, Unlimited, Performance, and Developer Edition organizations, the Case Assigned Template setting specified in Support Settings determines the email text. For other records, the email text is generated automatically and cannot be customized.
4. Depending on your user permissions and the type of object you’re transferring, you can select which related items to transfer.
5. Save your changes.

If your organization-wide default sharing for an object is set to Private, you see an error after changing the owner of a record for that object. The error occurs because you no longer have access to the record. This error is safe to ignore.

#### See Also

- [Considerations for Changing a Record’s Owner](https://help.salesforce.com/s/articleView?id=xcloud.account_owner_transfer.htm&release=264.0.0&type=5 "When you change a record’s owner, some items that are related to the record transfer to the new owner.")