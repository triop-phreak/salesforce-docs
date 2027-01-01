---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1094340d8bb00103c59c30e6fd5e75c81bf2effa10a720865025443251f29dcb
title: Enable SMS in the Activity Composer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/messaging_for_sales_setup_sms_in_activity_composer.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.messaging_for_sales_setup_sms_in_activity_composer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1b06f0b54470f838d4ee138802f3cc18077fc5cb90644e81d60846c133e386f3
description: To let sales reps start sending SMS messages, add the SMS button to the Activity Composer on record detail pages.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Enable SMS in the Activity Composer

To let sales reps start sending SMS messages, add the SMS button to the Activity Composer on record detail pages.

### Required Editions

| REQUIRED EDITIONS |
| --- |
| [View supported editions.](https://help.salesforce.com/s/articleView?id=service.messaging_editions.htm&type=5&language=en_US) |
|   |

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d26761e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26761e73 ">To modify page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26761e73 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. In Setup, enter Object Manager and then click **Object Manager**.
2. Click the object you want to add the messaging action for (Leads, Contacts, or Person Accounts).
3. Click **Page Layouts** and select the page layout you want to update.
4. Drag the Send Message action from the Mobile and Lightning Actions section to Salesforce Mobile and Lightning Experience Actions. Be sure to drag the Send Message action with the name \_SendConversationMessage.
5. Click **Save**.