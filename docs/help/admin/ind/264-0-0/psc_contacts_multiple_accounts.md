---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 189d880798c56bcdb51045c8c933932b188a61d010e24020a9d36bc81881efd3
title: Set Up Contacts to Multiple Accounts in Public Sector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_contacts_multiple_accounts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_contacts_multiple_accounts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 18b29ac0f84e881c743b50ec91095b3fd591d08762e1958673abfcf420ee960f
description: Allow users to relate a constituent's contact record to more than one account so that you can more accurately and flexibly track their relationships.
products:
  - Public Sector
release: "264"
---
# Set Up Contacts to Multiple Accounts in Public Sector

Allow users to relate a constituent's contact record to more than one account so that you can more accurately and flexibly track their relationships.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d109458e65">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d109458e65 ">To edit Account Settings and page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d109458e65 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

By default, a contact record is related to one account, but there are myriad reasons to relate a constituent’s contact record to multiple accounts in Public Sector. For example, a constituent may apply for multiple licenses or permits for different business (and person) accounts. Or, if you use party relationship groups, you must relate contacts to multiple accounts to make constituents members of a group or household.

For these scenarios and others, enable Contacts to Multiple Accounts so that you can relate one contact—a person account—to multiple accounts without creating duplicate records. When Contacts to Multiple Accounts is enabled, the account in the Account Name field on the contact record is the contact’s primary account. The relationship between the contact and its primary account is a direct relationship. All other accounts that are related to the contact are indirect relationships.

## Turn on Contacts to Multiple Accounts

First, turn on Contact to Multiple Accounts.

1. From Setup, in the Quick Find box, enter Account Settings, and then select **Account Settings**.
2. Click **Edit**.
3. In Contacts to Multiple Accounts Settings, select **Allow users to relate a contact to multiple accounts**.
4. Save your changes.

## Add the Related Contacts Related List to the Account Page Layout

Next, make it easy for users to see related contacts or group members on an account record page.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)

Note Related Contacts is only available as an account related list when Contacts to Multiple Accounts is enabled.

1. From Setup, in Object Manager, click **Account**.
2. Click **Page Layouts** and then click **Account Layout**.
3. In the palette, click **Related Lists**.
4. Drag **Related Contacts** to Related Lists in the layout.
5. Save your changes.

#### See Also

- [Contacts to Multiple Accounts](https://help.salesforce.com/s/articleView?id=sales.shared_contacts_overview.htm&type=5&language=en_US)
- [Manage Group Membership and Households in Public Sector](https://help.salesforce.com/s/articleView?id=ind.psc_household.htm&release=264.0.0&type=5 "Define groups of individuals, such as households or trusts, and use them to deliver support services that are tailored to the group.")