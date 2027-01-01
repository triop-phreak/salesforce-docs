---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 86cdb2cca7394c4b0d38ed6274b0b75239b49c0297ea5b68dfa5011067c5c26a
title: Customize Actions for Inventory Processes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_sample_inventory_management_customize_actions_count_operations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_sample_inventory_management_customize_actions_count_operations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6382f24f5a88b7264b16628d337218d9f6ea15f860d85f3b7db2a6913dbfd6c2
description: Create custom actions to override buttons in the Inventory Count Assessment records and in the Inventory Operations records.
products:
  - Life Sciences
release: "264"
---
# Customize Actions for Inventory Processes

Create custom actions to override buttons in the Inventory Count Assessment records and in the Inventory Operations records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d87561e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d87561e68 ">To override buttons for inventory operations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d87561e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. Override the New and View buttons for the Inventory Count Assessment object.
    1. From the object management settings for Inventory Count Assessment, go to Buttons, Links, and Actions.
    2. Next to the New button, click ![Dropdown](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/sample_dropdown_object_icon.png) and select **Edit**.
    3. In the Override Properties pane, under Lightning Component Override, select **Lightning Component**.
    4. In the dropdown next to Lightning Component, select **lsc4ce:InventoryCountAssessment**.
    5. Save your changes.
    6. Repeat these steps for the View button, but in the Lightning Component dropdown, select **lsc4ce:ViewSamplelnventory**.
2. Override the Edit, New, and View buttons for the Inventory Operations object.
    1. From the object management settings for Inventory Operations, go to Buttons, Links, and Actions.
    2. Next to the Edit button, click ![Dropdown](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/sample_dropdown_object_icon.png) and select **Edit**.
    3. In the Override Properties pane, under Lightning Component Override, select **Lightning Component**.
    4. In the dropdown next to Lightning Component, select **lsc4ce:InventoryOperations**.
    5. Save your changes.
    6. Repeat these steps for the New and View buttons. For the New button, select **lsc4ce:InventoryOperations**. For the View button, select **lsc4ce:ViewSampleTransaction**.

#### See Also

- [https://help.salesforce.com/s/articleView?id=platform.actions\_overview.htm&type=5](https://help.salesforce.com/s/articleView?id=platform.actions_overview.htm&type=5&language=en_US)
- Quick Actions