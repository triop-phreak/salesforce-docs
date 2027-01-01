---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a786b9efc1cdecbaf0c9c7778e3ed03c3c39bed01e1fc0164f50da661e3ee529
title: Create Custom Report Types for Account Contact Relationships
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/shared_contacts_custom_report_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.shared_contacts_custom_report_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9e0a378d41029299670929d1fc41d27cf32b454c8231d29846d4121a0bd17019
description: If you’ve enabled Contacts to Multiple Accounts, run reports that show the relationships between contacts and accounts. First, set up custom report types so that sales managers and other teammates can create the reports they need.
products:
  - Sales Cloud
release: "264"
---
# Create Custom Report Types for Account Contact Relationships

If you’ve enabled Contacts to Multiple Accounts, run reports that show the relationships between contacts and accounts. First, set up custom report types so that sales managers and other teammates can create the reports they need.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Contact Manager</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d31479e82">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31479e82 ">To create or update custom report types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31479e82 ">Manage Custom Report Types</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31479e82 ">To delete custom report types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31479e82 ">Modify All Data</td>

          </tr>
        </tbody>
      </table>

1. Make sure you’re familiar with custom report types and the general steps for creating and maintaining them.
2. Create custom report types with the appropriate object relationships, and configure them as necessary.
    
    Check out these examples of custom report types to get you started.
    
         
    | Report type | Lets teammates run reports that show | A (Primary Object) | B | C | Make sure you also |
    | --- | --- | --- | --- | --- | --- |
    | Related Contacts | All the contacts, both direct and indirect, that are related to accounts. | Accounts | Contact Relationships |   | Add the Direct and Full Name fields to the Contact Relationships page layout. |
    | Related Accounts | All the accounts, both direct and indirect, that are related to contacts. | Contacts | Account Relationships |   |   |
    | Related Contacts with or without Activities | All the contacts, both direct and indirect, that are related to accounts, and whether there’s recent activity. | Accounts | Contact Relationships | Activities |   |
3. Deploy the report types you want to make available.
4. Let your sales teams know that they can create reports using these custom report types.

#### See Also

- [Contacts to Multiple Accounts](https://help.salesforce.com/s/articleView?id=sales.shared_contacts_overview.htm&release=264.0.0&type=5 "People often work with more than one company. A business owner might own more than one company or a consultant might work on behalf of multiple organizations. Relate a single contact to multiple accounts so you can easily track the relationships between people and businesses without creating duplicate records.")
- [Set Up Contacts to Multiple Accounts](https://help.salesforce.com/s/articleView?id=sales.shared_contacts_set_up.htm&release=264.0.0&type=5 "Let your sales reps easily track the relationships between the customers and businesses they work with. Contacts to Multiple Accounts is quick to set up and allows reps to relate a single contact record to multiple accounts.")