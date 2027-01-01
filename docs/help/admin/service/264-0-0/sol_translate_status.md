---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9f396ba0721272f8d258f98f9ee22cd9368d26b4b87cb155033d9d581c342700
title: Set Multilingual Solution Statuses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/sol_translate_status.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.sol_translate_status.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7e9e9e6510e443c0df7f21df3daa9cc6743ef5c208e64b39c7d4f040d675e87e
description: After you modify a master solution, you can adjust the statuses of each translated solution associated with it and notify users to update those translations.
products:
  - Service Cloud
release: "264"
---
# Set Multilingual Solution Statuses

After you modify a master solution, you can adjust the statuses of each translated solution associated with it and notify users to update those translations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.legacy_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d31019e55">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31019e55 ">To change the status of translated solutions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31019e55 ">Edit on solutions </td>

          </tr>
        </tbody>
      </table>

1. Choose a status for the translated solution from the Status picklist. For example, Draft, Reviewed, or Duplicate. The picklist values available for you to choose from are set by your administrator.
2. Select the Out of Date checkbox to indicate that the master solution has been updated and that the translated solution may need translating. The translated solution will be marked Out of Date on the Translated Solution related list of the master solution.
3. Select the Send Notification checkbox if you want the last active user who created or modified the solution to receive an email notifying them that the master solution has been updated and that the translated solution may need translating. The user displayed in the Notification Recipient column will receive the email. Email notices are system-generated and cannot be modified. The email notification is in the language of the notification recipient.
4. Click **Save**.

#### See Also

- [Multilingual Solutions Overview](https://help.salesforce.com/s/articleView?id=service.sol_translate.htm&release=264.0.0&type=5 "The multilingual solutions feature helps you translate solutions and solution categories into the languages supported by Salesforce so that customers and support reps can find answers to inquiries in the language with which they are most comfortable.")
- [Solution Fields](https://help.salesforce.com/s/articleView?id=service.sol_fields.htm&release=264.0.0&type=5 "An alphabetical list of solution fields.")