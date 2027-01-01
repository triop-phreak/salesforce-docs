---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c6f4f696d40d70e30accac35ef46813d6359b8e5dd624f07f2842670ad8c6011
title: Create a Display Record to Test the Add Wizard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_master_detail_extn_create_display_with_add_wizard.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_master_detail_extn_create_display_with_add_wizard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2ff630fe95c7e298735bc042725a2498758c13e5a38bddb01a5fa9024e87618a
description: Test the Create wizard for displays in Visual Studio Code based Modeler. Add a display record using the workflow configured on the Add Display page. Verify that the new display record appears in the master display list.
products:
  - Consumer Goods
release: "264"
---
# Create a Display Record to Test the Add Wizard

Test the Create wizard for displays in Visual Studio Code based Modeler. Add a display record using the workflow configured on the Add Display page. Verify that the new display record appears in the master display list.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d31095e60">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31095e60 ">To test the wizard workflow in VS Code Modeler</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31095e60 ">Customizer, Developer</td>

          </tr>
        </tbody>
      </table>

1. In Visual Studio (VS) Code based Modeler, build your contracts by running `sf mdl build`.
2. Restart the simulator app.
3. On the Display Details page, click **Add Display**.
4. In the Add Display window, enter the required details for the display record.
5. Click **Create**.
6. Verify that the new display record appears in the master display list.

![The offline mobile app screen image shows the Create button on the Add Display page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/custom_master_detail_extn_test_add_wizard.png)