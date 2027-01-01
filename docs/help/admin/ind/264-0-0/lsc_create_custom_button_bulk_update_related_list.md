---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f7f0d29f8296509a0daf54b4b9ee209cb1d0cf3a1e27844e652f2e073d5cbfc6
title: Create a Custom Button for Bulk Update
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_create_custom_button_bulk_update_related_list.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_create_custom_button_bulk_update_related_list.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c77598e68bda58b7f0b0ac6fbc51fed3ad3b84d06dd766b2350468f9142bb3b2
description: Create a custom button that enables users to perform bulk updates on records directly from a related list.
products:
  - Life Sciences
release: "264"
---
# Create a Custom Button for Bulk Update

Create a custom button that enables users to perform bulk updates on records directly from a related list.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d222486e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d222486e68 ">To create or change custom buttons or links:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d222486e68 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From the object management settings of the object you want to add a custom button for, select **Buttons, Links, and Actions**, and then select **New Button or Link**.
2. Provide a label and name for the button. For example, Bulk Update.
3. For Display Type, select **List Button**.
4. If **Display Checkboxes (for Multi-Record Selection)** is selected, clear it.
5. For Behavior, select a behavior for the button.
6. Select the content source as **URL**, and enter the URL in this format:`{!URLFOR("/lightning/n/lsc4ce__BulkUpdate?c__parentRecordId=" + {ParentObjectName}.Id + "&c__relatedObject={RelatedObjectName}" + "&c__relationFieldApiName {RelatedObjectRelationFieldName}" + "&c__relatedRelationShipName={RelatedListApiName}")}`
7. Check syntax.
8. Save your changes.