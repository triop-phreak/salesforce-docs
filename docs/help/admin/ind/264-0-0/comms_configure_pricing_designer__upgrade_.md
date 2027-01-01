---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 751637c4ca4f2b792795fae6a3d5d3ef128e069d82555575a5fc01e0e617801a
title: Configure Pricing Designer (Upgrade)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_configure_pricing_designer__upgrade_.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_configure_pricing_designer__upgrade_.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 337f673f08607db1a3406d3082544b3023a3cc709bb9cc820764e9e039022426
description: This topic contains configuration steps for the Salesforce Industries Pricing Designer. Salesforce Industries Vlocity Pricing Designer is the next-generation pricing administration application. It provides a unified user experience with improved efficiency and agility to create and maintain product pricing, promotions, and associated rules, giving both business and IT users access to the pricing management capabilities they need.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Configure Pricing Designer (Upgrade)

This topic contains configuration steps for the Salesforce Industries Pricing Designer. Salesforce Industries Vlocity Pricing Designer is the next-generation pricing administration application. It provides a unified user experience with improved efficiency and agility to create and maintain product pricing, promotions, and associated rules, giving both business and IT users access to the pricing management capabilities they need.

For Spring '22 and later releases, the following configuration steps are automated:

- Set up the Lightning record pages for all related objects.
- Assign page layouts for all objects except for Pricing Plan Step, Pricing Variable, and Pricing Variable Binding.
- Set up the Compact Layout (Highlights Panel) for related objects.
- Remove actions from Page Layout.
- Assign the **Default Price List** field to **Catalog Layout (Vlocity)** page layout.
- Assign Implementation Name and Method Name columns to the Pricing Plan table.
- Assign **New Promotion** and **New Discount** buttons to the list view for the Promotion object.

Perform the following steps to ensure the Pricing Designer displays the correct page layouts and compact layouts.

1. Set up the Pricing Designer Lightning App:
    
    - From Setup, enter App Manager in the **Quick Find** box.
    - Click App Manager. The Lightning Experience App Manager page appears.
    - Scroll down and click Vlocity Pricing Designer. If you do not see **Vlocity Pricing Designer**, but instead see **Vlocity Pricing Console**, then continue with the following steps.
    - Click the arrow on the right, then click Edit. The App Details and Branding page appears.
    - If the name is **Vlocity Pricing Console**:
        
        - In the **App Name** field, update the Label to Vlocity Pricing Designer.
        - In the **Description** field, type Manage Pricing Configuration.
        - Click Save.
    - From the left panel, click User Profiles.
    - Ensure that your Administrator profile (e.g., System Administrator) is active under the **Selected Profiles** list.
        
        ![Admin Profile page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/vpd_adminprofile.png)
    - Click Save.
2. Assign a Page Layout to the profile and record type:
    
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
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d403777e298">
                      <p style="margin-bottom:0;">Label from Object Manager</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d403777e304">
                      <p style="margin-bottom:0;">Lightning Record Page Layout to select</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d403777e310">
                      <p style="margin-bottom:0;">Record Type</p>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Label from Object Manager" class="slds-cell-wrap" style="vertical-align:top;" headers="d403777e298 ">
                      <p style="margin-bottom:0;">Pricing Plan Step</p>
                    </td>

                    <td data-label="Lightning Record Page Layout to select" class="slds-cell-wrap" style="vertical-align:top;" headers="d403777e304 ">
                      <p style="margin-bottom:0;">Vlocity EPC Pricing Plan Step Layout</p>
                    </td>

                    <td data-label="Record Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d403777e310 ">
                      <p style="margin-bottom:0;">Master</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Label from Object Manager" class="slds-cell-wrap" style="vertical-align:top;" headers="d403777e298 ">
                      <p style="margin-bottom:0;">Pricing Variable</p>
                    </td>

                    <td data-label="Lightning Record Page Layout to select" class="slds-cell-wrap" style="vertical-align:top;" headers="d403777e304 ">
                      <p style="margin-bottom:0;">Vlocity EPC Pricing Variable Layout</p>
                    </td>

                    <td data-label="Record Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d403777e310 ">
                      <p style="margin-bottom:0;">Master</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Label from Object Manager" class="slds-cell-wrap" style="vertical-align:top;" headers="d403777e298 ">
                      <p style="margin-bottom:0;">Pricing Variable Binding</p>
                    </td>

                    <td data-label="Lightning Record Page Layout to select" class="slds-cell-wrap" style="vertical-align:top;" headers="d403777e304 ">
                      <p style="margin-bottom:0;">Vlocity EPC Pricing Variable Binding Layout</p>
                    </td>

                    <td data-label="Record Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d403777e310 ">
                      <p style="margin-bottom:0;">Master</p>
                    </td>

                  </tr>
                </tbody>
              </table>
3. Rename the **Promotion** tab:
    
    - Click Setup.
    - In the **Quick Find** box, type Rename Tabs and Labels.
    - Click Rename Tabs and Labels.
    - In the **Custom Tabs** section, beside **Promotions**, click Edit.
    - Change the value of **Plural** to Promotions/Discounts.
    - Click Save.
4. Ensure the following tabs appear in the Pricing Designer:
    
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