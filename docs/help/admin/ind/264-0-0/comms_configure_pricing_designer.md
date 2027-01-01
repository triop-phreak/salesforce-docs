---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d1a2bad4ca68343e7bff211b64f31cfc0f4637e14de423d32abbc64243d0c2cc
title: Configure Pricing Designer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_configure_pricing_designer.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_configure_pricing_designer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0c94028bbc3f383e2f2d9f7d18e45ce7f4cfb6fb217015efeae3f422c745a334
description: This topic contains configuration steps for the Salesforce Industries Pricing Designer. Salesforce Industries Pricing Designer is the next-generation pricing administration application. It provides a unified user experience with improved efficiency and agility to create and maintain product pricing, promotions, and associated rules, giving both business and IT users access to the pricing management capabilities they need.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Configure Pricing Designer

This topic contains configuration steps for the Salesforce Industries Pricing Designer. Salesforce Industries Pricing Designer is the next-generation pricing administration application. It provides a unified user experience with improved efficiency and agility to create and maintain product pricing, promotions, and associated rules, giving both business and IT users access to the pricing management capabilities they need.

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
2. Set up the Default Lightning Record Page:
    
    - Click Setup.
    - Click Object Manager.
    - In the **Quick Find** box, search for the **Price List** object.
    - Under the **Label** column, click the Price List object. The Price List Object Details page appears.
    - From the panel on the left, click Lightning Record Pages.
    - Click Vlocity EPC Price List Page.
    - Click View or Edit, whichever is available.
    - Click Activation.
    - Click APP, RECORD TYPE AND PROFILE.
        
        ![Activate Vlocity EPC Price List page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/vpd_plp_activation.png)
    - Click Assign to App, Record Types and Profile. This button only appears when you first access the page. Once you assign the record to a profile, you no longer see this button.
        
        The Select Apps dialog appears.
    - Check **Vlocity Pricing Designer**, then click Next.
        
        ![Select Apps dialog](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/vpd_select_apps.png)
    - Select the Form Factor, such as **Desktop**, then click Next.
    - Select the Master record type to display the **Vlocity EPC Price List Page** record page, then click Next.
    - Check the System Administrator profile for which you would like to provide access to the Product Designer, then click Next.
    - Review the app, record type, profile, and form factor combinations that will display the **Vlocity EPC Price List Page** record page.
    - Click Save.
    - Click the Back arrow to exit the Lightning setup page.
    - Repeat these steps to assign Lightning Record pages for these remaining objects:
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col>
                  <col>
                  <col>
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d58371e317">
                      <p style="margin-bottom:0;">Label from Object Manager</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d58371e323">
                      <p style="margin-bottom:0;">Lightning Record Pages to
                        select</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d58371e329">
                      <p style="margin-bottom:0;">Record Type</p>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Label from Object Manager" class="slds-cell-wrap" style="vertical-align:top;" headers="d58371e317 ">
                      <p style="margin-bottom:0;">Pricing Plan</p>
                    </td>

                    <td data-label="Lightning Record Pages to select" class="slds-cell-wrap" style="vertical-align:top;" headers="d58371e323 ">
                      <p style="margin-bottom:0;">Vlocity EPC Pricing Plan
                        Page</p>
                    </td>

                    <td data-label="Record Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d58371e329 ">
                      <p style="margin-bottom:0;">Master</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Label from Object Manager" class="slds-cell-wrap" style="vertical-align:top;" headers="d58371e317 ">
                      <p style="margin-bottom:0;">Pricing Variable</p>
                    </td>

                    <td data-label="Lightning Record Pages to select" class="slds-cell-wrap" style="vertical-align:top;" headers="d58371e323 ">
                      <p style="margin-bottom:0;">Vlocity EPC Pricing Variable
                        Page</p>
                    </td>

                    <td data-label="Record Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d58371e329 ">
                      <p style="margin-bottom:0;">Master</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Label from Object Manager" class="slds-cell-wrap" style="vertical-align:top;" headers="d58371e317 ">
                      <p style="margin-bottom:0;">Promotion</p>
                    </td>

                    <td data-label="Lightning Record Pages to select" class="slds-cell-wrap" style="vertical-align:top;" headers="d58371e323 ">
                      <p style="margin-bottom:0;">Vlocity EPC Promotion Page</p>
                    </td>

                    <td data-label="Record Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d58371e329 ">
                      <p style="margin-bottom:0;">Master, Promotion</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Label from Object Manager" class="slds-cell-wrap" style="vertical-align:top;" headers="d58371e317 ">
                      <p style="margin-bottom:0;">Promotion</p>
                    </td>

                    <td data-label="Lightning Record Pages to select" class="slds-cell-wrap" style="vertical-align:top;" headers="d58371e323 ">
                      <p style="margin-bottom:0;">Vlocity EPC Discount Page</p>
                    </td>

                    <td data-label="Record Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d58371e329 ">
                      <p style="margin-bottom:0;">Discount</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Label from Object Manager" class="slds-cell-wrap" style="vertical-align:top;" headers="d58371e317 ">
                      <p style="margin-bottom:0;">Time Plan</p>
                    </td>

                    <td data-label="Lightning Record Pages to select" class="slds-cell-wrap" style="vertical-align:top;" headers="d58371e323 ">
                      <p style="margin-bottom:0;">Vlocity EPC Time Plan Page</p>
                    </td>

                    <td data-label="Record Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d58371e329 ">
                      <p style="margin-bottom:0;">Master</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Label from Object Manager" class="slds-cell-wrap" style="vertical-align:top;" headers="d58371e317 ">
                      <p style="margin-bottom:0;">Time Policy</p>
                    </td>

                    <td data-label="Lightning Record Pages to select" class="slds-cell-wrap" style="vertical-align:top;" headers="d58371e323 ">
                      <p style="margin-bottom:0;">Vlocity EPC Time Policy
                        Page</p>
                    </td>

                    <td data-label="Record Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d58371e329 ">
                      <p style="margin-bottom:0;">Master</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Label from Object Manager" class="slds-cell-wrap" style="vertical-align:top;" headers="d58371e317 ">
                      <p style="margin-bottom:0;">Charge Measurement</p>
                    </td>

                    <td data-label="Lightning Record Pages to select" class="slds-cell-wrap" style="vertical-align:top;" headers="d58371e323 ">
                      <p style="margin-bottom:0;">Vlocity EPC Charge Measurement
                        Page</p>
                    </td>

                    <td data-label="Record Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d58371e329 ">
                      <p style="margin-bottom:0;">Master</p>
                    </td>

                  </tr>
                </tbody>
              </table>
3. Assign a Page Layout to the profile and record type:
    
    - Click Setup.
    - Click Object Manager.
    - In the **Quick Find** box, search for the **Charge Measurement** object.
    - Click Page Layouts.
    - Click the Page Layout Assignments button in the upper right corner.
    - Click Edit Assignment.
    - Select System Administrator.
    - Go back to the top and set **Page Layout To Use** to Vlocity EPC Charge Measurement Layout.
    - Click Save.
    - Repeat the previous steps, but instead of using the Charge Measurement object, repeat the steps to assign Lightning Record pages for these remaining objects:
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col>
                  <col>
                  <col>
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d58371e583">
                      <p style="margin-bottom:0;">Label from Object Manager</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d58371e589">
                      <p style="margin-bottom:0;">Lightning Record Page Layout
                        to select</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d58371e595">
                      <p style="margin-bottom:0;">Record Type</p>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Label from Object Manager" class="slds-cell-wrap" style="vertical-align:top;" headers="d58371e583 ">
                      <p style="margin-bottom:0;">Promotion</p>
                    </td>

                    <td data-label="Lightning Record Page Layout to select" class="slds-cell-wrap" style="vertical-align:top;" headers="d58371e589 ">
                      <p style="margin-bottom:0;">Vlocity EPC Discount
                        Layout</p>
                    </td>

                    <td data-label="Record Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d58371e595 ">
                      <p style="margin-bottom:0;">Discount</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Label from Object Manager" class="slds-cell-wrap" style="vertical-align:top;" headers="d58371e583 ">
                      <p style="margin-bottom:0;">Pricing Plan Step</p>
                    </td>

                    <td data-label="Lightning Record Page Layout to select" class="slds-cell-wrap" style="vertical-align:top;" headers="d58371e589 ">
                      <p style="margin-bottom:0;">Vlocity EPC Pricing Plan Step
                        Layout</p>
                    </td>

                    <td data-label="Record Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d58371e595 ">
                      <p style="margin-bottom:0;">Master</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Label from Object Manager" class="slds-cell-wrap" style="vertical-align:top;" headers="d58371e583 ">
                      <p style="margin-bottom:0;">Pricing Plan</p>
                    </td>

                    <td data-label="Lightning Record Page Layout to select" class="slds-cell-wrap" style="vertical-align:top;" headers="d58371e589 ">
                      <p style="margin-bottom:0;">Vlocity EPC Pricing Plan
                        Layout</p>
                    </td>

                    <td data-label="Record Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d58371e595 ">
                      <p style="margin-bottom:0;">Master</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Label from Object Manager" class="slds-cell-wrap" style="vertical-align:top;" headers="d58371e583 ">
                      <p style="margin-bottom:0;">Price List</p>
                    </td>

                    <td data-label="Lightning Record Page Layout to select" class="slds-cell-wrap" style="vertical-align:top;" headers="d58371e589 ">
                      <p style="margin-bottom:0;">Vlocity EPC Price List
                        Layout</p>
                    </td>

                    <td data-label="Record Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d58371e595 ">
                      <p style="margin-bottom:0;">Master</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Label from Object Manager" class="slds-cell-wrap" style="vertical-align:top;" headers="d58371e583 ">
                      <p style="margin-bottom:0;">Promotion</p>
                    </td>

                    <td data-label="Lightning Record Page Layout to select" class="slds-cell-wrap" style="vertical-align:top;" headers="d58371e589 ">
                      <p style="margin-bottom:0;">Vlocity EPC Promotion
                        Layout</p>
                    </td>

                    <td data-label="Record Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d58371e595 ">
                      <p style="margin-bottom:0;">Master, Promotion</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Label from Object Manager" class="slds-cell-wrap" style="vertical-align:top;" headers="d58371e583 ">
                      <p style="margin-bottom:0;">Pricing Variable</p>
                    </td>

                    <td data-label="Lightning Record Page Layout to select" class="slds-cell-wrap" style="vertical-align:top;" headers="d58371e589 ">
                      <p style="margin-bottom:0;">Vlocity EPC Pricing Variable
                        Layout</p>
                    </td>

                    <td data-label="Record Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d58371e595 ">
                      <p style="margin-bottom:0;">Master</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Label from Object Manager" class="slds-cell-wrap" style="vertical-align:top;" headers="d58371e583 ">
                      <p style="margin-bottom:0;">Pricing Variable Binding</p>
                    </td>

                    <td data-label="Lightning Record Page Layout to select" class="slds-cell-wrap" style="vertical-align:top;" headers="d58371e589 ">
                      <p style="margin-bottom:0;">Vlocity EPC Pricing Variable
                        Binding Layout</p>
                    </td>

                    <td data-label="Record Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d58371e595 ">
                      <p style="margin-bottom:0;">Master</p>
                    </td>

                  </tr>
                </tbody>
              </table>
4. Set up the Compact Layouts from the Highlights panel:
    
    - Click Setup.
    - Click Object Manager.
    - In the **Quick Find** box, search for the **Price List** object.
    - Click Price List.
    - Click Compact Layouts.
    - Click Vlocity EPC Price List Compact Layout.
    - Click the Compact Layout Assignment button.
    - Click Edit Assignment.
    - Assign the **Vlocity EPC Price List Compact Layout** to the Master or other record types.
    - Repeat the previous steps, but instead of using the Price List object, repeat the steps to assign Lightning Record pages for these remaining objects:
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col>
                  <col>
                  <col>
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d58371e849">
                      <p style="margin-bottom:0;">Label from Object Manager</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d58371e855">
                      <p style="margin-bottom:0;">Lightning Record Pages to
                        select</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d58371e861">
                      <p style="margin-bottom:0;">Record Type</p>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Label from Object Manager" class="slds-cell-wrap" style="vertical-align:top;" headers="d58371e849 ">
                      <p style="margin-bottom:0;">Pricing Plan</p>
                    </td>

                    <td data-label="Lightning Record Pages to select" class="slds-cell-wrap" style="vertical-align:top;" headers="d58371e855 ">
                      <p style="margin-bottom:0;">Vlocity EPC Pricing Plan
                        Compact Layout</p>
                    </td>

                    <td data-label="Record Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d58371e861 ">
                      <p style="margin-bottom:0;">Master</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Label from Object Manager" class="slds-cell-wrap" style="vertical-align:top;" headers="d58371e849 ">
                      <p style="margin-bottom:0;">Promotion</p>
                    </td>

                    <td data-label="Lightning Record Pages to select" class="slds-cell-wrap" style="vertical-align:top;" headers="d58371e855 ">
                      <p style="margin-bottom:0;">Vlocity EPC Promotion Compact
                        Layout</p>
                    </td>

                    <td data-label="Record Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d58371e861 ">
                      <p style="margin-bottom:0;">Master, Promotion</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Label from Object Manager" class="slds-cell-wrap" style="vertical-align:top;" headers="d58371e849 ">
                      <p style="margin-bottom:0;">Promotion</p>
                    </td>

                    <td data-label="Lightning Record Pages to select" class="slds-cell-wrap" style="vertical-align:top;" headers="d58371e855 ">
                      <p style="margin-bottom:0;">Vlocity EPC Discount Compact
                        Layout</p>
                    </td>

                    <td data-label="Record Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d58371e861 ">
                      <p style="margin-bottom:0;">Discount</p>
                    </td>

                  </tr>
                </tbody>
              </table>
5. Remove actions from Page Layout:
    
    - Click Setup.
    - Click Object Manager.
    - In the **Quick Find** box, search for the **Charge Measurement** object.
    - Click Charge Measurement.
    - Click Page Layouts.
    - Click Vlocity EPC Charge Measurement Layout.
    - Under **Salesforce Mobile and Lightning Experience Actions** section, click the **Override the predefined actions** link and remove all the actions.
        
        To remove an action, drag it from the actions section and drop it on the list above.
    - Click Save.
    - Repeat the previous steps, but instead of using the Charge Measurement object, repeat the steps to remove actions for these remaining objects:
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col>
                  <col>
                  <col>
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d58371e1030">
                      <p style="margin-bottom:0;">Label from Object Manager</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d58371e1036">
                      <p style="margin-bottom:0;">Lightning Record Pages to
                        select</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d58371e1042">
                      <p style="margin-bottom:0;">Additional Step</p>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Label from Object Manager" class="slds-cell-wrap" style="vertical-align:top;" headers="d58371e1030 ">
                      <p style="margin-bottom:0;">Pricing Plan</p>
                    </td>

                    <td data-label="Lightning Record Pages to select" class="slds-cell-wrap" style="vertical-align:top;" headers="d58371e1036 ">
                      <p style="margin-bottom:0;">Vlocity EPC Pricing Plan
                        Layout</p>
                    </td>

                    <td data-label="Additional Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d58371e1042 ">

                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Label from Object Manager" class="slds-cell-wrap" style="vertical-align:top;" headers="d58371e1030 ">
                      <p style="margin-bottom:0;">Price List</p>
                    </td>

                    <td data-label="Lightning Record Pages to select" class="slds-cell-wrap" style="vertical-align:top;" headers="d58371e1036 ">
                      <p style="margin-bottom:0;">Vlocity EPC Price List
                        Layout</p>
                    </td>

                    <td data-label="Additional Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d58371e1042 ">

                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Label from Object Manager" class="slds-cell-wrap" style="vertical-align:top;" headers="d58371e1030 ">
                      <p style="margin-bottom:0;">Promotion</p>
                    </td>

                    <td data-label="Lightning Record Pages to select" class="slds-cell-wrap" style="vertical-align:top;" headers="d58371e1036 ">
                      <p>Vlocity EPC Promotion
                        Layout</p>
                      <p style="margin-bottom:0;">Vlocity EPC Discount
                        Layout</p>
                    </td>

                    <td data-label="Additional Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d58371e1042 ">
                      <p style="margin-bottom:0;">Drag and drop <strong class="uicontrol">Edit
                          (Promotion__c.Promotion_Edit)</strong> Quick
                        Action from <strong class="uicontrol">Mobile &amp;
                          Lightning Actions</strong> onto the <strong class="uicontrol">Salesforce
                          Mobile and Lightning Experience
                          Actions</strong> section.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Label from Object Manager" class="slds-cell-wrap" style="vertical-align:top;" headers="d58371e1030 ">
                      <p style="margin-bottom:0;">Pricing Variable</p>
                    </td>

                    <td data-label="Lightning Record Pages to select" class="slds-cell-wrap" style="vertical-align:top;" headers="d58371e1036 ">
                      <p style="margin-bottom:0;">Vlocity EPC Pricing Variable
                        Layout</p>
                    </td>

                    <td data-label="Additional Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d58371e1042 ">

                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Label from Object Manager" class="slds-cell-wrap" style="vertical-align:top;" headers="d58371e1030 ">
                      <p style="margin-bottom:0;">Time Plan</p>
                    </td>

                    <td data-label="Lightning Record Pages to select" class="slds-cell-wrap" style="vertical-align:top;" headers="d58371e1036 ">
                      <p style="margin-bottom:0;">Vlocity EPC Time Plan
                        Layout</p>
                    </td>

                    <td data-label="Additional Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d58371e1042 ">

                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Label from Object Manager" class="slds-cell-wrap" style="vertical-align:top;" headers="d58371e1030 ">
                      <p style="margin-bottom:0;">Time Policy</p>
                    </td>

                    <td data-label="Lightning Record Pages to select" class="slds-cell-wrap" style="vertical-align:top;" headers="d58371e1036 ">
                      <p style="margin-bottom:0;">Vlocity EPC Time Policy
                        Layout</p>
                    </td>

                    <td data-label="Additional Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d58371e1042 ">

                    </td>

                  </tr>
                </tbody>
              </table>
6. Assign the **Default Price List** field to **Catalog Layout (Vlocity)** page layout:
    
    - Click Setup.
    - Click Object Manager.
    - In the **Quick Find** box, search for the **Catalog** object.
    - Click Catalog.
    - Click Page Layouts.
    - Click Catalog Layout (Vlocity). The layout editor appears.
    - In the page layout list, click Fields.
    - Drag **Default Price List** field (**DefaultPriceListId**) and drop it under the **Catalog Detail** section.
    - Click Save.
7. Assign Implementation Name and Method Name columns to the Pricing Plan table:
    
    - Click Setup.
    - Click Object Manager.
    - In the **Quick Find** box, search for the **Pricing Plan** object.
    - Click Pricing Plan.
    - Click Page Layouts.
    - Click Vlocity EPC Pricing Plan Layout.
    - In the **Related Lists** section, click the Related List Properties (wrench) icon.
        
        ![Vlocity EPC Pricing Plan Layout](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/vpd_pricingplansteps.png)
    - Under **Available Fields**, select Implementation Name and Method Name and add them to **Selected Fields**.
    - Click OK.
    - Click Save.
8. Assign **New Promotion** and **New Discount** buttons to the list view for the Promotion object:
    
    - Click Setup.
    - Click Object Manager.
    - In the **Quick Find** box, search for the **Promotion** object.
    - Click Promotion.
    - Click Search Layouts for Salesforce Classic.
    - Click the associated drop-down for **List View** and click Edit. The Promotion List View page appears.
    - In the **Standard Buttons** section, uncheck **New \[New\]**.
    - In the **Available Buttons** section, select New Promotion and New Discount and add them to the **Selected Buttons** list.
    - Click Save.
    - Repeat the above steps to assign the **New Price List** button to the **Price List Object**.
9. Rename the **Promotion** tab:
    
    - Click Setup.
    - In the **Quick Find** box, type Rename Tabs and Labels.
    - Click Rename Tabs and Labels.
    - In the **Custom Tabs** section, beside **Promotions**, click Edit.
    - Change the value of **Plural** to Promotions/Discounts.
    - Click Save.
10. Ensure the following tabs appear in the Pricing Designer:
    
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