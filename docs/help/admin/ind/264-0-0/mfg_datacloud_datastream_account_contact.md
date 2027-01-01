---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fbd888e2df3f1fd699fac88619dae6b82dc26b24a297f272ae94050212583db2
title: Manufacturing Cloud Mappings for Contact
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_datacloud_datastream_account_contact.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_datacloud_datastream_account_contact.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2102475c763b00199c8cb525240069a751ee07b95b4a08f8f41b20047b1a30dc
description: These data mappings are for the Account Contact data source object that’s used with the Salesforce CRM connector. Use these mappings to store information about people related to accounts, such as the people who work at distributors or suppliers, or individuals related to a business. You can customize the mappings to meet your needs.
products:
  - Manufacturing
release: "264"
---
# Manufacturing Cloud Mappings for Contact

These data mappings are for the Account Contact data source object that’s used with the Salesforce CRM connector. Use these mappings to store information about people related to accounts, such as the people who work at distributors or suppliers, or individuals related to a business. You can customize the mappings to meet your needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</p>
          </td>

        </tr>
      </tbody>
    </table>

Here are the predefined field mappings for the data stream.

  
| Data Model Object Field | Data Model Object Field Type | Corresponding Source Object Field |
| --- | --- | --- |
| Account | Text | Account ID |
| Account Contact Id | Text | Contact ID |
| Contact Email | Text | Email |
| Created Date | DateTime | Created Date |
| First Name | Text | First Name |
| Last Modified Date | DateTime | Last Modified Date |
| Last Name | Text | Last Name |
| Title | Text | Title |