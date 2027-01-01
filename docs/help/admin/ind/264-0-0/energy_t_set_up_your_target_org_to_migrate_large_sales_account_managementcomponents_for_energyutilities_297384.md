---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fd895b6134a0714806795f55bb130a7e2f8e8de358c87fadc16cdac2f47e86cb
title: Configure Your Org for Large Account Sales Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_t_set_up_your_target_org_to_migrate_large_sales_account_managementcomponents_for_energyutilities_297384.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_t_set_up_your_target_org_to_migrate_large_sales_account_managementcomponents_for_energyutilities_297384.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0036f880afee3657970ebb4b2870490ef5e10aa81f24a5c154441d15f078262e
description: Configure your org for Large Account Sales Management. After you complete this configuration, you can download and deploy the Large Account Sales Management components.
products:
  - Energy and Utilities
release: "264"
---
# Configure Your Org for Large Account Sales Management

Configure your org for Large Account Sales Management. After you complete this configuration, you can download and deploy the Large Account Sales Management components.

Before You Begin

- If you haven't already done so, install ​the Salesforce Industries Communications, Media, and Energy managed package on your target org and complete the [Post-Install steps for CME](https://help.salesforce.com/s/articleView?id=ind.comms_post_install_steps_for_cme__order_management__and_contract_lifecycle_management.htm&language=en_US&type=5).
- Ensure that you have set up Industries CPQ on your org. See [Industries Configure, Price, Quote (CPQ)](https://help.salesforce.com/s/articleView?id=ind.comms_industries_configure__price__quote__cpq_.htm&type=5&language=en_US).
- Enable usage pricing in your target org. See [Usage-Based Pricing for Industries CPQ](https://help.salesforce.com/s/articleView?id=ind.comms_enable_usage_pricing_for_industries_cpq.htm&language=en_US&type=5).
- [Deploy Industries CPQ in LWC with Standard OmniStudio](https://help.salesforce.com/s/articleView?id=ind.comms_deploy_industries_cpq_in_lwc_with_omnistudio_enabled.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/images/icon_note.png)

Note Large Account Sales Management is supported only for orgs that use Standard OmniStudio Content, and Standard OmniStudio Content and Runtime. To find out which OmniStudio version your org uses, see

[Considerations for Using OmniStudio with Energy & Utilities Cloud](https://help.salesforce.com/s/articleView?id=ind.energy_considerations_for_using_omnistudio.htm&language=en_US&type=5)

To configure your org for Large Account Sales Management, perform these steps in sequence:

## Disable the Cache in Your Org for Large Account Sales Management

Disable cache to avoid the custom labels being stored in the cache.

1. Go to **Setup**.
2. In the Quick Find box, search Custom , and click **Custom Settings** from the search results.
3. Click **Card Framework Configuration**.
4. Click **Manage** in the **Custom Setting Definition Detail**.
5. Verify if the **Default Organization Level Value** record exists.
    
    If it does not exist, create a new record:
    
    - Click **New** .
    - In Location, select **Profile**, then select **System Administrator**.
    - Select **Disable Cache**.
    - Click **Save**.
6. Select the **Disable Cache** checkbox if it is already not selected.

## Enable Account Contact Relationship

Enabling the Account Contact Relationship access mapping allows sales agents to easily track the relationships between the customers and businesses they work with.

1. Go to **Setup**.
2. In the Quick Find box, search Account and select **Account Settings**.
3. Click **Edit**.
4. Select **Allow users to relate a contact to multiple accounts**, and click **Save**.

## Setup Activity Component in Record Page Settings

Configure the record page settings to enable Activity Timeline for Large Account Sales Management

1. Go to Setup, in the Quick Find box search and open **Record Page Settings**.
2. In the **Default Activities** section, select **Activity Timeline**.
3. Click **Save**.

## (Optional) Enable Feed Tracking

Feed tracking is an optional feature allowing you to track any changes or updates for a specific record or object.

1. Click **Setup**.
2. In the Quick Find box, search Feed and open **Feed Tracking**.
3. In the Object section, select the object for which you want to enable feed tracking.
4. In the Fields section of the object, select **Enable Feed Tracking**.
5. Click **Save**.

## Setup Service Point Object

Add meter type values to the service point object in the target org.

Before you begin, enable usage pricing in your target org. See [Usage-Based Pricing for Industries CPQ](https://help.salesforce.com/s/articleView?id=ind.comms_enable_usage_pricing_for_industries_cpq.htm&language=en_US).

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
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8529e520">
                      <p style="margin-bottom:0;">Value</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8529e526">
                      <p style="margin-bottom:0;">API Name</p>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d8529e520 ">
                      <p style="margin-bottom:0;">Smart Meter</p>
                    </td>

                    <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d8529e526 ">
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
                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d8529e520 ">
                      <p style="margin-bottom:0;">Standard</p>
                    </td>

                    <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d8529e526 ">
                      <p style="margin-bottom:0;">Standard</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d8529e520 ">
                      <p style="margin-bottom:0;">Prepaid Meter</p>
                    </td>

                    <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d8529e526 ">Prepaid Meter</td>

                  </tr>
                </tbody>
              </table>
6. Click **Save**.

## Set Up Product Object Picklists

Configure picklist values and dependent picklists for the Product object.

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

## Set Up Currency Code

Add currency code settings for the types of currency your company transacts with.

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

## Enable Lightning Knowledge for Energy & Utilities

Enable Lightning Knowledge to use your Knowledge base in Large Account Sales Management application.

Follow the instructions in [Enable Lightning Knowledge](https://help.salesforce.com/s/articleView?id=service.knowledge_lightning_enable.htm&type=5&language=en_US) to enable knowledge settings. This information is located in the Salesforce Help and Training Center.

## Update Permission Set To Access Custom Settings

Update a CPQ or DC permission set to access a custom setting for Large Account Sales Management.

Update any of these permission sets with a sample code that enables access to the custom setting vlocity\_cmt\_\_CustomObjectMap\_\_c.

- CPQ:Runtime:CartOperations
- CPQ:Runtime:ViewAndApplyDiscounts
- CPQ:Runtime:CPQCartUI
- DC:Runtime:Shopping

For the sample code, see [Fine-tune Permissions for vlocity\_cmt\_\_CustomObjectMap\_\_c](https://help.salesforce.com/s/articleView?id=release-notes.rn_industries_cpq_fine_tune_permissions_for_vlocity_cmt_customobjectmap_c.htm&language=en_US).

## Sharing Settings for Large Account Sales Management

Consider updating your sharing settings to grant access to the objects used by Large Account Sales Management.

These are suggestions only—your organization may have different security model requirements. Check with your system administrator or implementation partner for help and advice about sharing settings.

From Setup, find and click Sharing Settings.

 
| Object | Default Internal Access |
| --- | --- |
| Omni Process | Public Read Only |
| Omni UI Card | Public Read Only |
| Omni Data Transformation | Public Read Only |