---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4660d1573713b1209c414ba22687e9d6dedd6665a2f7c569b071f9ddd5c5c57d
title: Map a Checkbox Field to a Salesforce Multi-Select Field
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_sf_connector_map_checkbox.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_map_checkbox.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6661ea729c2b791bb09ad6dd428f5ce01c12f71eaf57cee1867ebfd9ac15a51f
description: You can map a checkbox field from Account Engagement to a Salesforce picklist (multi-select) field. If you edit an existing Account Engagement custom field or manually enter the values, make sure that the values match exactly in both systems.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Map a Checkbox Field to a Salesforce Multi-Select Field

You can map a checkbox field from Account Engagement to a Salesforce picklist (multi-select) field. If you edit an existing Account Engagement custom field or manually enter the values, make sure that the values match exactly in both systems.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d102968e44">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d102968e44 ">To configure fields:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d102968e44 ">
              <span>Account Engagement Administrator role</span>
            </td>

          </tr>
        </tbody>
      </table>

You can’t map an Account Engagement multi-select field to Salesforce checkboxes. They have different field types and don’t sync.

1. Edit the prospect field.
2. From the Salesforce Field Name dropdown, select the name of the Salesforce field. The type and values automatically populate in the checkbox field.
3. Deselect **Keep this field’s type and possible values (for dropdowns, radio buttons, checkboxes) in sync with the CRM**.
4. Set the sync behavior.
5. Change the type to **Checkbox**.
6. Add or edit the values. Make sure that they match your Salesforce field’s values exactly.
7. Save the field.