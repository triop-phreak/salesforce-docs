---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 65acefc2c16ef9464cbe8d127a815ba9a4afad158c98fd97eac24141d458f944
title: Record Translated Names
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/account_local.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.account_local.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 938e4085bd470966f259bd6b3f04a6e35df98224f97d277362dd8234c00410a6
description: Use local name fields to store translated names for accounts, contacts, or leads.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Record Translated Names

Use local name fields to store translated names for accounts, contacts, or leads.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Business accounts available in: <strong>All</strong> Editions except
              <strong>Database.com</strong>
            </p>
            <p style="margin-bottom:0;">Person accounts available in <strong>Enterprise</strong>,
              <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions
            </p>
          </td>

        </tr>
      </tbody>
    </table>

For example, you can store the name of an account in the default language in your Salesforce org and the account’s or user’s language. The following fields can have corresponding local names:

 
| Standard Field | Local Name Field |
| --- | --- |
| Account Name | Account Name (Local) |
| Contact: First Name | Contact: First Name (Local) |
| Contact: Middle Name | Contact: Middle Name (Local) |
| Contact: Last Name | Contact: Last Name (Local) |
| Lead: Company | Lead: Company Name (Local) |
| Lead: First Name | Lead: First Name (Local) |
| Lead: Middle Name | Lead: Middle Name (Local) |
| Lead: Last Name | Lead: Last Name (Local) |

Local names do not affect the user’s language settings. Depending on your page layout settings, they can both be displayed on the detail or edit page.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_note.png)

Note When viewed from a report, empty local name fields display different values depending on whether the report is standard or custom. If the local name field is empty:

- Standard reports display the value from the standard name field. So if First Name (Local) is empty, the value for First Name is displayed.
- Custom reports display an empty value. So if First Name (Local) is empty, the field is displayed empty.