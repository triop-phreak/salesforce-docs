---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 300cb0906e0d5aec959092b44c3c7324d502e436b1da19857da95c4b28fd5cf6
title: Configure Your Org for Customer Acquisition Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/set_up_your_os-enabled_target_org.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.set_up_your_os-enabled_target_org.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4d410a4a9802613d603651f84d3da85367b8e9ddb1a9e1deaaeaf1bd125ab877
description: Configure your org for Customer Acquisition Management. After you complete this configuration, you can download and deploy the static resources components.
products:
  - Energy and Utilities
release: "264"
---
# Configure Your Org for Customer Acquisition Management

Configure your org for Customer Acquisition Management. After you complete this configuration, you can download and deploy the static resources components.

Before You Begin:

If you haven't already done so, install ​the Salesforce Industries Communications, Media, and Energy managed package on your target org and complete the Post-Install steps for CME.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/images/icon_note.png)

Note Customer Acquisition Management is supported only for orgs that use Standard OmniStudio Content, and Standard OmniStudio Content and Runtime. To find out which OmniStudio version your org uses, see

[Considerations for Using OmniStudio with Energy & Utilities Cloud](https://help.salesforce.com/s/articleView?id=ind.energy_considerations_for_using_omnistudio.htm&language=en_US&type=5)

.

To begin, set up an Experience Cloud site and enable digital experiences in your org.

1. Follow the steps in [Enable Digital Experiences](https://help.salesforce.com/s/articleView?id=experience.networks_enable.htm&type=5&language=en_US).
2. Follow the steps in [Create an Experience Cloud Site](https://help.salesforce.com/s/articleView?id=experience.networks_creating.htm&type=5&language=en_US) to set up a sample digital experience site.

Next, perform each of these steps in sequence:

## Disable Lightning Web Security

Disable Lightning Web Security before you deploy static resource components to the target org.

1. Click **Setup**.
2. In Quick Find, enter Session Settings and click **Session Settings** under **Security**.
3. Under **Lightning Web Security**, deselect the **Use Lightning Web Security for Lightning web components and Aura components** checkbox.
4. Save your changes.
5. Refresh the application cache by logging out of the org and then logging back in.

## Verify Session Settings for Energy & Utilities

Verify that the clickjack protection settings are disabled on the target org.

1. Go to **Setup**.
2. In the Quick Find box, search Session Settings.
3. In the **Clickjack Protection** section, make sure the following two checkboxes are not selected:
    
    - **Enable clickjack protection for customer Visualforce pages with standard headers**
    - **Enable clickjack protection for customer Visualforce pages with headers disabled**
4. Click **Save**.

## Enable Usage Pricing

You must enable usage pricing in your target org. Follow the instructions in Industries CPQ documentation.

Follow the procedure in [Usage-Based Pricing for Industries CPQ](https://help.salesforce.com/s/articleView?id=ind.comms_enable_usage_pricing_for_industries_cpq.htm&language=en_US) to enable usage pricing in your target org.

## Set Up Service Point Meter Types

Add meter type values to the service point object in the target org.

1. Go to **Setup** and click **Object Manager**.
2. In the Quick Find box, search Service. Click **Service Point** from the search results.
3. Click **Field and Relationships**.
4. Click **Meter Type**.
5. In the **Values** section, click **New** and add the following values:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col style="width:50%">
                  <col style="width:50%">
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23618e364">
                      <p style="margin-bottom:0;">Value</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23618e370">
                      <p style="margin-bottom:0;">API Name</p>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d23618e364 ">
                      <p style="margin-bottom:0;">Smart Meter</p>
                    </td>

                    <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23618e370 ">
                      <p>Smart</p>
                      <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                        <div class="slds-media slds-media_responsive">
                          <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/images/icon_note.png" alt="Note"></span></div>
                          <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> To ensure that service point meter types are populated correctly, you must manually update the API name to <kbd>Smart</kbd>.</div>
                        </div>
                      </div>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d23618e364 ">
                      <p style="margin-bottom:0;">Standard</p>
                    </td>

                    <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23618e370 ">
                      <p style="margin-bottom:0;">Standard</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d23618e364 ">
                      <p style="margin-bottom:0;">Prepaid Meter</p>
                    </td>

                    <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23618e370 ">Prepaid Meter</td>

                  </tr>
                </tbody>
              </table>
6. Click **Save**.

## Set Up Product Object

Configure field values for the Product object in the target org.

1. In the Object Manager, search Product in the Quick Find box, and select **Product**.
2. Click **Field and Relationships**.
3. In the Quick Find box, search Family, and select **Product Family**.
4. In the Product Family Picklist Values section, click **New** and add the following picklist values:
    
    - None (default value)
    - Electricity
    - Gas
    - Dual Fuel
5. Click **Back to Product Fields**.
6. Add the picklist values for the following two Product fields:
    
    - **Type** with picklist values: None, Commodity, Add-on, Cost Component
    - **Sub Type** with picklist values: Electricity, Gas, Dual Fuel, Unit Rate, Standing Charge
7. Click **Back to Product Fields**.
8. In Field and Relationships, click **Field Dependencies**.
9. Select **New**.
10. For the **Controlling Field** select Type, and for the **Dependent Field** select Sub-Type.
11. Click **Continue**.
12. Use the **Include Values** and **Exclude Values** to create a dependency matrix as displayed in the screenshot:
    
    ![Dependency matrix for the fields](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/energy_utilities/images/type_sybtype_field_dependency_matrix_tareget_org.png)
13. Click **Save**.

## Set Up Currency Code for Pricing Element

Add currency codes to Pricing Element object.

1. In the Object Manager, search Pricing in the Quick Find box, and select **Pricing Element**.
2. Click **Field and Relationships**.
3. In the Quick Find box, search Currency, and select **Currency Code**.
4. In the **Values** section, add the currency codes that are configured in the Default Price List in your org. Set your country's currency code as the default.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/images/icon_note.png)
    
    Note For successful migration, the currency codes must be the same as those in the Default Price List. You must also add EUR and GBP currency codes in the value list.
    
    To find the Default Price List, follow these steps:
    
    - In the App Launcher, search price and select **PriceList**.
    - From the **Recently Viewed** dropdown, select **All**.
    - Click the **Default Price List**.
5. Go back to **Setup**.
6. In the Quick Find box, search Company and select **Company Information**.
7. In the **Organization Detail** section, click **Edit**.
8. Set the value of **Currency Locale** to your currency code.
9. Click **Save**.

## Add Flexcard Designer Page

Add the Flexcard Designer Page components to your target org.

1. From the App Launcher, search and click **OmniStudio FlexCards**.
2. In the OmniStudio FlexCards list, open the active version of any flexcard.
3. Click the gear icon on the top right corner and click **Edit Page**.
4. Remove all the components on the screen by clicking **Delete** on the top-right corner of each component.
5. In the Components panel on the left, collapse the **Standard** and **Custom** sections. From the **Custom - Managed** section, do the following:
    1. Drag the **cardDesignerHeader** component and drop it in top section of the page.
    2. Drag the **cardPreview** component and drop it in the left section of the page.
    3. Drag the **rightSidebar** component and drop it in the right section of the page.
6. Click **Save** in the top-right corner.
7. Click **Activate** in the activation window, then in the **Activation: Vlocity Card Designer** window, click **Assign as Org Default**.

The Flexcard Designer page now displays correctly in the target org.

## Enable Decision Matrices and Expression Sets

Enable the tabs for Decision Matrices and Expression sets to make them available by default.

1. To enable enhanced profile user interface, follow these steps:
    1. In the Quick Find box, search User, and click **User Management Settings** from the search results.
    2. Enable **Enhanced Profile User Interface**.
        
        With Enhanced Profile User Interface, you can easily navigate to profile-related options.
2. Click **Setup**.
3. In **Quick Find**, enter Profiles and click **Profiles**.
4. In the **Profiles** list, click a profile. For example, click **System Administrator**.
5. Click **Edit**.
6. Under Custom App Settings, select **Business Rules Engine**.
7. Under **Tab Settings**, for Decision Matrices and Expression Sets, select **Default On**.
8. Save your changes.

## Update Industries CPQ Configurations

Update the Industries CPQ configurations for Customer Acquisition Management.

1. In App Launcher, click **Vlocity CMT Administration**.
2. Under Custom Settings, click **CPQ Configuration Setup**.
3. Set the value of the **CacheAPI.CreateCartFromContextKey** configuration to true, and **Save** your changes.

## Enable Business Rules Engine and Translation settings

Enable the Business Rules Engine (BRE) settings and the Translation language settings for Customer Acquisition Management.

1. Go to **Setup**.
2. In the Quick Find box, search Business Rules and click **Business Rules Engine Settings**.
3. Click **Enable**.
4. In the Quick Find box, search Translation and click **Translation Language Settings**.
5. Click **Enable**.

## Disable Account Duplicate Rule

Disable the Account Duplicate Rule for Customer Acquisition Management.

1. Go to **Setup**.
2. In the Quick Find box, search Duplicate, and click **Duplicate Rules**.
3. From the list of duplicate rules, click **Standard Account Duplicate Rule**.
4. Click **Deactivate**.

## Setup Custom Permissions and Custom Settings

Add custom permissions to the System Administrator profile for Customer Acquisition Management.

1. Go to **Setup**.
2. In the Quick Find box, search Custom Permissions, and click **Custom Permissions** from the search results.
    1. Click **New**.
    2. Create custom permission SfiCAMAdminPermission with the following values:
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="SfiCAMAdminPermission Custom Permissions">
                    <colgroup>
                      <col>
                      <col>
                    </colgroup>
                    <thead class="slds-text-title_caps ">
                      <tr class="">
                        <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23618e1340">
                          <p style="margin-bottom:0;">Field</p>
                        </th>
                        <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23618e1346">
                          <p style="margin-bottom:0;">Value</p>
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d23618e1340 ">
                          <p style="margin-bottom:0;">Label</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d23618e1346 ">
                          <p style="margin-bottom:0;">SfiCAMAdminPermission</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d23618e1340 ">
                          <p style="margin-bottom:0;">Name</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d23618e1346 ">
                          <p style="margin-bottom:0;">SfiCAMAdminPermission</p>
                        </td>

                      </tr>
                    </tbody>
                  </table>
    3. Create custom permission VEEDigitalOrderPermission with the following values:
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="VEEDigitalOrderPermission Custom Permissions">
                    <colgroup>
                      <col>
                      <col>
                    </colgroup>
                    <thead class="slds-text-title_caps ">
                      <tr class="">
                        <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23618e1411">
                          <p style="margin-bottom:0;">Field</p>
                        </th>
                        <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23618e1417">
                          <p style="margin-bottom:0;">Value</p>
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d23618e1411 ">
                          <p style="margin-bottom:0;">Label</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d23618e1417 ">
                          <p style="margin-bottom:0;">VEEDigitalOrderPermission</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d23618e1411 ">
                          <p style="margin-bottom:0;">Name</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d23618e1417 ">
                          <p style="margin-bottom:0;">VEEDigitalOrderPermission</p>
                        </td>

                      </tr>
                    </tbody>
                  </table>
    4. Click **Save**.
3. In the Quick Find box, search Custom Settings, and click **Custom Settings** from the search results.
    1. Click **New**.
    2. Create custom setting sfiEnergyCAMModifiedProductsCode with the following values:
        
         
        | FIELD | VALUE |
        | --- | --- |
        | Label | sfiEnergyCAMModifiedProductsCode |
        | Object Name | sfiEnergyCAMModifiedProductsCode |
    3. Click **Save**.
4. In the Quick Find box, search Schema, and click **Schema Settings** from the search results.
    1. Enable **Manage list custom settings type**.
5. In the Quick Find box, search Profile, and click **Profiles** from the search results.
6. Click **System Administrator** profile.
    1. In the **Apps** section, select **Custom Permissions**.
    2. Click **Edit**.
    3. Add **VEEDigitalOrderPermission** and **SfiCAMAdminPermission** to the **Enable Custom Permissions** box.
    4. Click **Save**.
7. In the **Apps** section, select **Custom Setting Definitions**.
    1. Click **Edit**.
    2. Add **sfiEnergyCAMModifiedProductsCode** to **Enable Custom Setting Definitions** box.
    3. Click **Save**.

## Disable Cache in Your Target Org for Energy & Utilities

Disable cache to avoid the custom labels being stored in the cache.

1. Go to **Setup**.
2. In the Quick Find box, search Custom , and click **Custom Settings** from the search results.
3. Click **Card Framework Configuration**.
4. Click **Manage** in the **Custom Setting Definition Detail**.
5. Verify if the **Default Organization Level Value** record exists.
    
    If it does not exist, create a new record:
    
    - Click **New**.
    - Set Location to **Profile** **System Administrator**.
    - Select **Disable Cache**.
    - Click **Save**.
6. Select the **Disable Cache** checkbox if it is already not selected.

The primary set up steps are now complete for Customer Acquisition Management. However, ff you haven't already done so, it's time to [Enable Digital Experiences](https://help.salesforce.com/s/articleView?id=experience.networks_enable.htm&type=5&language=en_US) and [Create an Experience Cloud Site](https://help.salesforce.com/s/articleView?id=experience.networks_creating.htm&type=5&language=en_US).