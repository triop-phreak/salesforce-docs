---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 02638fb6914de53c81d80d8f6995b12474f60e5a59a7c8d25c342478dad5d1c9
title: Set Up the Vlocity Pricing Designer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_set_up_the_vlocity_pricing_designer.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_set_up_the_vlocity_pricing_designer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2c5ee152ea0455fd982a5daf01c2d193c41fc1316752e580deab090f6c488d14
description: Perform the following steps to ensure the Pricing Designer displays the correct page layouts and compact layouts.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Set Up the Vlocity Pricing Designer

Perform the following steps to ensure the Pricing Designer displays the correct page layouts and compact layouts.

1. Assign a Page Layout to the profile and record type:
    
    - Click Setup.
    - Click Object Manager.
    - In the **Quick Find** box, search for the **Pricing Plan** object.
    - Click Page Layouts.
    - Click the Page Layout Assignments button in the upper right corner.
    - Click Edit Assignment.
    - Select System Administrator.
    - Go back to the top and set **Page Layout To Use** to Vlocity EPC Pricing Plan Layout.
    - Click Save.
    - Repeat the previous steps, but instead of using the Pricing Plan object, repeat the steps to assign Lightning Record pages for these remaining objects:
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col>
                  <col>
                  <col>
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d244940e111">
                      <p style="margin-bottom:0;">Label from Object Manager</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d244940e117">
                      <p style="margin-bottom:0;">Lightning Record Page Layout to select</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d244940e123">
                      <p style="margin-bottom:0;">Record Type</p>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Label from Object Manager" class="slds-cell-wrap" style="vertical-align:top;" headers="d244940e111 ">
                      <p style="margin-bottom:0;">Pricing Plan Step</p>
                    </td>

                    <td data-label="Lightning Record Page Layout to select" class="slds-cell-wrap" style="vertical-align:top;" headers="d244940e117 ">
                      <p style="margin-bottom:0;">Vlocity EPC Pricing Plan Step Layout</p>
                    </td>

                    <td data-label="Record Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d244940e123 ">
                      <p style="margin-bottom:0;">Master</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Label from Object Manager" class="slds-cell-wrap" style="vertical-align:top;" headers="d244940e111 ">
                      <p style="margin-bottom:0;">Pricing Variable</p>
                    </td>

                    <td data-label="Lightning Record Page Layout to select" class="slds-cell-wrap" style="vertical-align:top;" headers="d244940e117 ">
                      <p style="margin-bottom:0;">Vlocity EPC Pricing Variable Layout</p>
                    </td>

                    <td data-label="Record Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d244940e123 ">
                      <p style="margin-bottom:0;">Master</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Label from Object Manager" class="slds-cell-wrap" style="vertical-align:top;" headers="d244940e111 ">
                      <p style="margin-bottom:0;">Pricing Variable Binding</p>
                    </td>

                    <td data-label="Lightning Record Page Layout to select" class="slds-cell-wrap" style="vertical-align:top;" headers="d244940e117 ">
                      <p style="margin-bottom:0;">Vlocity EPC Pricing Variable Binding Layout</p>
                    </td>

                    <td data-label="Record Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d244940e123 ">
                      <p style="margin-bottom:0;">Master</p>
                    </td>

                  </tr>
                </tbody>
              </table>
2. Rename the **Promotion** tab:
    
    - Click Setup.
    - In the **Quick Find** box, type Rename Tabs and Labels.
    - Click Rename Tabs and Labels.
    - In the **Custom Tabs** section, beside **Promotions**, click Edit.
    - Change the value of **Plural** to Promotions/Discounts.
    - Click Save.