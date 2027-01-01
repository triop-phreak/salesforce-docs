---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6cd012346be3056bad5275f2c5c56b5065e300c82406c0bf77a2fd4d055c9a11
title: Create and Upload Packages for Advanced Account Forecast Product Category
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_aaf_product_category_create_package.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_aaf_product_category_create_package.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 29bb778cace0fae0dd03b7bf1fdbcdf98bf8fd0a4a4ae1e0cef4b55d8c4707d1
description: Create and upload packages in your Learning trial org with the required assets for Advanced Account Forecast Product Category.
products:
  - Manufacturing
release: "264"
---
# Create and Upload Packages for Advanced Account Forecast Product Category

Create and upload packages in your Learning trial org with the required assets for Advanced Account Forecast Product Category.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d42590e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d42590e66 ">To create the package:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d42590e66 ">Create AppExchange Packages</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d42590e66 ">To upload the package:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d42590e66 ">Upload AppExchange Packages</td>

          </tr>
        </tbody>
      </table>

1. Log in to your [Learning trial org](https://help.salesforce.com/s/articleView?id=ind.mfg_learn_trial_orgs.htm&release=264.0.0&type=5 "Get hands-on experience with Manufacturing Cloud and Rebate Management in a full-featured trial experience. Trial orgs are intended for proof of concept and guided self-exploration. Trial orgs expire in 30 days.").
2. From Setup, in the Quick Find box, enterPackage Manager, and then select **Package Manager**.
3. Click **New**.
4. Enter these details.
    
    - Package Name: ProdCatgField\_pkg1
    - Description: Custom fields for Advanced Account Forecasting Product Categories.
5. Click **Save**.
6. Click **Add** to define components.
7. Select **Custom Field** in Component Type and select these fields on the Advanced Account Forecast Fact object.
    
    - Adjusted Forecasted Quantity
    - Adjusted Forecasted Revenue
    - Parent Category
    - Product Category
    - Sales Agreement Quantity from Products
    - Sales Agreement Quantity from Categories
    - Sales Agreement Revenue from Products
    - Sales Agreement Revenue from Categories
8. Click **Add to Package**.
    
    ![Package 1 for Product Category Hierarchy](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/pch_package_1.png)
9. Click **Upload**.
10. Enter these details and click **Upload**.
    
    - Version Name: ProdCategory
    - Version Number: 1.0
    
    An installation package URL is generated.
    
    ![Upload package for AAF Product Category](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/pch_upload_package.png)
11. Make a note of the installation package URL. This URL is used to install the custom fields into your org.
12. In Package Manager, click **New** to create another package with these details.
    
    - Package Name: ProdCatgField\_pkg2
    - Description: Custom Data Processing Engine templates and flows for Advanced Account Forecasting Product Categories.
13. Add these components in the ProdCatgField\_pkg2 package.
    
      
    | Component Type | Component API Name | Description |
    | --- | --- | --- |
    | Aura Component Bundle | CH\_InstallationPage | Component used on a Lightning page to create a forecast set record for Product Category Hierarchy. |
    | Batch Calculation Job Definition | Generate\_Category\_Forecast\_Sample | DPE definition to generate a forecast with product categories. |
    | Batch Calculation Job Definition | Recalculate\_Category\_Forecast\_Sample | DPE definition to recalculate a forecast with product categories. |
    | Batch Calculation Job Definition | Regenerate\_Account\_Forecast\_Sample | DPE definition to regenerate a forecast with product categories. |
    | Batch Calculation Job Definition | Rollover\_Category\_Forecast\_Sample | DPE definition to rollover a forecast with product categories. |
    | Lightning Page | CreateCategoryHierarchyMetadata | Lightning page to set up the Product Category Hierarchy metadata and components. |
    | Tab | Create\_Category\_Hierarchy\_Metadata | Custom tab available on the App Launcher to create the forecast set data. |
    | Flow Definition | Install\_AAF\_Product\_Category\_Hierarchy \_Forecast\_Set | A flow to create the forecast set record. |
    | Flow Definition | industries\_mfg\_GenerateForecastDPESampleScheduleFlow | Scheduled flow for the Generate Category Forecast Sample DPE. |
    | Flow Definition | industries\_mfg\_RecalculateForecastDPESampleScheduleFlow | Scheduled flow for the Recalculate Category Forecast Sample DPE. |
    | Flow Definition | industries\_mfg\_RegenerateForecastDPESampleScheduleFlow | Scheduled flow for the Regenerate Category Forecast Sample DPE. |
    | Flow Definition | industries\_mfg\_RolloverForecastDPESampleScheduleFlow | Scheduled flow for the Rollover Category Forecast Sample DPE. |
    | Flow Definition | industries\_mfg\_GenerateForecastDPESampleScreenFlow | Screen flow for the Generate Category Forecast Sample DPE. |
    | Flow Definition | industries\_mfg\_RecalculateForecastDPESampleScreenFlow | Screen flow for the Recalculate Category Forecast Sample DPE. |
    | Flow Definition | industries\_mfg\_RegenerateForecastDPESampleScreenFlow | Screen flow for the Regenerate Category Forecast Sample DPE. |
    | Flow Definition | industries\_mfg\_RolloverForecastDPESampleScreenFlow | Screen flow for the Rollover Category Forecast Sample DPE. |
    | Permission Set | Manufacturing\_AAF\_Product\_Category\_Hierarchy | Permission set with the required permissions for Product Category Hierarchy. |
14. Enter these details and upload the package.
    
    - Version Name: ProdCategory 2
    - Version Number: 1.0
15. Make a note of the installation package URL. This URL is used to install the additional assets for Advanced Account Forecast Product Category into your org.