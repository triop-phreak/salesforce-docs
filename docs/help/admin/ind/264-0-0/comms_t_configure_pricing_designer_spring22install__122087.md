---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ce50eb8ba736ca352010d414ddc0531b0cf41f60fea87e79152b4a872a9a09a2
title: Configure Pricing Designer Spring '22 and Winter '23 (Install)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_configure_pricing_designer_spring22install__122087.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_configure_pricing_designer_spring22install__122087.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 741e6c717540eb97dc8a6810ed249b270d3afb1ba271204af2830484d6d6d419
description: This topic contains configuration steps for the Salesforce Industries Pricing Designer. Salesforce Industries Pricing Designer is the next-generation pricing administration application. It provides a unified user experience with improved efficiency and agility to create and maintain product pricing, promotions, and associated rules, giving both business and IT users access to the pricing management capabilities they need.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Configure Pricing Designer Spring '22 and Winter '23 (Install)

This topic contains configuration steps for the Salesforce Industries Pricing Designer. Salesforce Industries Pricing Designer is the next-generation pricing administration application. It provides a unified user experience with improved efficiency and agility to create and maintain product pricing, promotions, and associated rules, giving both business and IT users access to the pricing management capabilities they need.

For Spring '22 and later releases, the following configuration steps are automated:

- Set up the Product Designer Lightning App.
- Set up the Lightning record pages for all related objects.
- Assign page layouts for all objects except for Pricing Plan Step, Pricing Variable, and Pricing Variable Binding.
- Set up the Compact Layout (Highlights Panel) for related objects.
- Remove actions from Page Layout.
- Assign the **Default Price List** field to **Catalog Layout (Vlocity)** page layout.
- Assign Implementation Name and Method Name columns to the Pricing Plan table.
- Assign **New Promotion** and **New Discount** buttons to the list view for the Promotion object.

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
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d337276e171">
                      <p style="margin-bottom:0;">Label from Object Manager</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d337276e177">
                      <p style="margin-bottom:0;">Lightning Record Page Layout to select</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d337276e183">
                      <p style="margin-bottom:0;">Record Type</p>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Label from Object Manager" class="slds-cell-wrap" style="vertical-align:top;" headers="d337276e171 ">
                      <p style="margin-bottom:0;">Pricing Plan Step</p>
                    </td>

                    <td data-label="Lightning Record Page Layout to select" class="slds-cell-wrap" style="vertical-align:top;" headers="d337276e177 ">
                      <p style="margin-bottom:0;">Vlocity EPC Pricing Plan Step Layout</p>
                    </td>

                    <td data-label="Record Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d337276e183 ">
                      <p style="margin-bottom:0;">Master</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Label from Object Manager" class="slds-cell-wrap" style="vertical-align:top;" headers="d337276e171 ">
                      <p style="margin-bottom:0;">Pricing Variable</p>
                    </td>

                    <td data-label="Lightning Record Page Layout to select" class="slds-cell-wrap" style="vertical-align:top;" headers="d337276e177 ">
                      <p style="margin-bottom:0;">Vlocity EPC Pricing Variable Layout</p>
                    </td>

                    <td data-label="Record Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d337276e183 ">
                      <p style="margin-bottom:0;">Master</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Label from Object Manager" class="slds-cell-wrap" style="vertical-align:top;" headers="d337276e171 ">
                      <p style="margin-bottom:0;">Pricing Variable Binding</p>
                    </td>

                    <td data-label="Lightning Record Page Layout to select" class="slds-cell-wrap" style="vertical-align:top;" headers="d337276e177 ">
                      <p style="margin-bottom:0;">Vlocity EPC Pricing Variable Binding Layout</p>
                    </td>

                    <td data-label="Record Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d337276e183 ">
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
3. Ensure the following tabs appear in the Pricing Designer:
    
    - Price Lists
    - Pricing Plans
    - Pricing Variables
    - Promotions and Discounts
    - Time Plans
    - Time Policies
    - Charge Measurements
    
    If you do not see any of these tabs, then:
    
    - Click Setup.
    - In the **Quick Find** field, type User Management Settings.
    - Click User Management Settings.
    - Disable Enhanced Profile User Interface.
    - In the **Quick Find** field, type Profiles.
    - Click Profiles.
    - Click System Administrator (which may be on the next page).
    - Click the Edit button of the currently used User Profile.
    - Under **Custom Tab Settings**, set Default On for the tab in question.
    - Click Save.