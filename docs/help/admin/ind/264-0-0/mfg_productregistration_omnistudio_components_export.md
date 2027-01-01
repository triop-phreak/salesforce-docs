---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1fabcfb953731ccb878ff5ad6b7fc340fc39783035a3478836098c8bf1a5953d
title: Export Product Registration OmniStudio Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_productregistration_omnistudio_components_export.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_productregistration_omnistudio_components_export.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8e3f4017675bb4a24541891e8def2081a1a7a62439be39c6d9d1d380ec0f8345
description: The Product Registration prebuilt app is made up of various OmniStudio components. To use the Product Registration app in your Salesforce org, first export the Product Registration OmniScript, FlexCard, Integration Procedures, and Omnistudio Data Mappers from your Learning trial org to your system.
products:
  - Manufacturing
release: "264"
---
# Export Product Registration OmniStudio Components

The Product Registration prebuilt app is made up of various OmniStudio components. To use the Product Registration app in your Salesforce org, first export the Product Registration OmniScript, FlexCard, Integration Procedures, and Omnistudio Data Mappers from your Learning trial org to your system.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d93456e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d93456e63 ">To export OmniStudio components</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d93456e63 ">OmniStudio Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. Log in to your [Learning trial org](https://help.salesforce.com/s/articleView?id=ind.mfg_learn_trial_orgs.htm&release=264.0.0&type=5 "Get hands-on experience with Manufacturing Cloud and Rebate Management in a full-featured trial experience. Trial orgs are intended for proof of concept and guided self-exploration. Trial orgs expire in 30 days.").
2. From the App Launcher, find and select **OmniStudio**.
3. Export the AssetWarranties FlexCard.
    1. From the navigation menu, select **OmniStudio FlexCards**.
    2. Select the AssetWarranties (version 1) FlexCard.
    3. From the list view menu, click **Export**.
        
        ![The OmniStudio FlexCard page with the AssetWarranties Flexcard highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/assetwarranties_flexcard.png)
    4. Click **Next**, and click **Next**.
    5. Click **Done**.
4. Export the Product Registration OmniScript and the related Data Mappers and Integration Procedures.
    1. From the navigation menu, select **OmniScripts**.
    2. Click ![Quick Action button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/quick_action.png) next to the Product Registration (Version 1) OmniScript, and select **Export**.
        
        ![The OmniScript page with the Product Registration omniscript highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/productregistration_omniscript.png)
    3. Click **Next**, and click **Next**.
    4. Click **Done**.
5. Export the CalculateAdditionalAssetWarrantyEndDate Integration Procedure.
    1. From the navigation menu, select **OmniStudio Integration Procedure**.
    2. Click ![Quick Action button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/quick_action.png) next to the CalculateAdditionalAssetWarrantyEndDate (Version 1) Integration Procedure, and select **Export**.
        
        ![The CalculateAdditionalAssetWarrantyEndDate integration procedure highlighted on theOmniStudio Integration Procedure page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/CalculateAdditionalAssetWarrantyEndDate_IntegrationProcedure.png)
    3. Click **Next**, and click **Next**.
    4. Click **Done**.
6. Export the DREXGETProductInfo and DREXGetProductInfoUsingScanner Data Mappers.
    1. From the navigation menu, select **OmniStudio Data Mappers**.
    2. Select the DREXGETProductInfo (Version 1) and DREXGetProductInfoUsingScanner Data Mappers.
    3. From the list view menu, click ![Export button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/export_button.png).
        
        ![The OmniStudio DataRaptors page with two dataraptors selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/productregistration_dataraptors.png)
    4. Click **Next**, and click **Next**.
    5. Click **Done**.

Import the Product Registration OmniStudio components to your Salesforce org. See [Import Product Registration OmniStudio Components](https://help.salesforce.com/s/articleView?id=ind.mfg_productregistration_omnistudio_components_import.htm&release=264.0.0&type=5 "Import the Product Registration OmniScript, FlexCard, Integration Procedures, and Omnistudio Data Mappers from your system to your Salesforce org.").

#### See Also

- [Exporting OmniScripts](https://help.salesforce.com/s/articleView?id=xcloud.os_exporting_omniscripts.htm&type=5&language=en_US)