---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4877eef72b14585bb6eb5873c9c6a68209c388888c8dacc21a64de33da70de6f
title: Delete a Custom Media Label
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/afcc_sv_delete_custom_media_label.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.afcc_sv_delete_custom_media_label.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ac8746e446f8054d962754bcc7608e4a6035ffd9b44bbd516a917c6fd820a3a3
description: You can delete a custom media label only if it isn't referenced in any active IVR flow.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Delete a Custom Media Label

You can delete a custom media label only if it isn't referenced in any active IVR flow.

### Required Editions

This article applies to:

Salesforce Voice (Native Telephony)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the user interfaces, editions, and add-ons that support Voice solutions by Salesforce.">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d163675e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d163675e67 ">To manage media:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d163675e67 ">Agentforce Contact Center Admin (Salesforce Voice) Permission Set</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Voice, and then select **Media Management**.
2. Click the **Media Labels** tab.
3. In the Custom Media Labels section, find the label and click **Delete**.
4. If the label is referenced in flows, deletion is blocked and a summary of the references is shown. Remove the label from those flows first, then return to delete it.
5. Confirm the deletion.