---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: de2e3bdbde7c2430035a44459a1ab696e40ca5cf344fd985ee4bde9b6e1eb5ca
title: Upgrade Advertising Sales Management From Summer '24 to Winter '25
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_upgrade_from_summer_24_to_winter_25.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_upgrade_from_summer_24_to_winter_25.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fbaa5a92c457b72aa95bd459a5bedf8c4e947dc99ce87f8449e38d339694d243
description: If you're already running Advertising Sales Management Summer '24 and want to upgrade to Advertising Sales Management Winter '25, complete the steps outlined here.
products:
  - Media
release: "264"
---
# Upgrade Advertising Sales Management From Summer '24 to Winter '25

If you're already running Advertising Sales Management Summer '24 and want to upgrade to Advertising Sales Management Winter '25, complete the steps outlined here.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_important.png)

Important Carefully review the changes that you deploy to production. Compare your existing files in production with the upgrade files before deploying. Make sure that you run these checks to avoid overwriting your customizations with the default upgrade files.

## Upgrade Summary

Upgrading Advertising Sales Management from one version to another requires careful planning. Team members who are assigned to perform the upgrade must have a deep understanding of version control, IDX Workbench, Git, and software development practices.

The Advertising Sales Management upgrade process requires that you extract and compare the new upgrade components with your existing, customized components. Git is a great tool for this process. You can utilize the branching and pull request features of Git to directly compare feature changes with your existing customizations. Then, use IDX Workbench to deploy only the changes that you want to deploy to production without overwriting the things that you want to keep.

## Upgrade Steps

To upgrade Advertising Sales Management to Winter '25, follow these instructions.

- **[Prepare for the Advertising Sales Management Upgrade](https://help.salesforce.com/s/articleView?id=ind.media_asm_upgrade_from_summer_24_to_winter_25.htm&release=264.0.0&type=5)**  
    Before you upgrade Advertising Sales Management components, prepare your Salesforce org.
- **[Download Advertising Sales Management Static Resource Files for Winter '25](https://help.salesforce.com/s/articleView?id=ind.media_asm_upgrade_from_summer_24_to_winter_25.htm&release=264.0.0&type=5)**  
    Download and reorganize the static resource files into folders before you use IDX Workbench to deploy the Advertising Sales Management components to your target org.
- **[Deploy New and Changed Components in Winter '25](https://help.salesforce.com/s/articleView?id=ind.media_asm_upgrade_from_summer_24_to_winter_25.htm&release=264.0.0&type=5)**  
    Compare changes between your target org and the Winter '25 components, then deploy the changes by using IDX Workbench.
- **[Major Changes in Advertising Sales Management Winter '25](https://help.salesforce.com/s/articleView?id=ind.media_asm_upgrade_from_summer_24_to_winter_25.htm&release=264.0.0&type=5)**  
    Here are the major changes made to core components in Advertising Sales Management in Winter '25.
- **[Components of the Winter '25 Upgrade YAML](https://help.salesforce.com/s/articleView?id=ind.media_asm_upgrade_from_summer_24_to_winter_25.htm&release=264.0.0&type=5)**  
    The YAML file for an upgrade contains the list of all changed core components in Advertising Sales Management for that particular release. A YAML file lists component types, as well as individual components within each type.

## Prepare for the Advertising Sales Management Upgrade

Before you upgrade Advertising Sales Management components, prepare your Salesforce org.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

Familiarize yourself with the [Advertising Sales Management known issues](https://help.salesforce.com/s/articleView?id=ind.media_advertising_sales_management_known_issues.htm&language=en_US) regarding the use of an older version of Advertising Sales Management on the latest version of the Communications, Media, and Energy managed package.

1. Install the [Alpha version of IDX Workbench](http://vlocity.s3-website-us-east-1.amazonaws.com/electron/index-alpha.html), and familiarize yourself with the process to [configure IDX Workbench for deployment between orgs](https://help.salesforce.com/s/articleView?id=xcloud.os_configure_for_deployment_between_orgs.htm&type=5&language=en_US).
    
    If you're migrating from an org that was set up by using static resources, follow this documentation. However, if you're upgrading by using static resource files, then set the local repository that you extracted the static resource files into as the source in IDX Workbench.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
    
    Note Salesforce recommends that you use macOS with the Alpha version of IDX Workbench.
2. Download the [Advertising Sales Management Summer '24 to Winter '25 Upgrade YAML file](https://volt.my.salesforce.com/sfc/p/o0000000IKm8/a/Qg000001dwht/8Gjs2slTmpkYJYQ1zjau1Jvlbgy7msAHT0dhMEkKspM) that contains the list of all Advertising Sales Management core components for this release.
    
    The YAML file lists the Advertising Sales Management core components that are either new or were changed in this release.

**See Also:**

[IDX Workbench Desktop Application](https://help.salesforce.com/s/articleView?id=xcloud.os_idx_workbench_desktop_application.htm&type=5&language=en_US)

[IDX Workbench Configuration for Deployment](https://help.salesforce.com/s/articleView?id=xcloud.os_idx_workbench_configuration_for_deployment.htm&type=5&language=en_US)

[Map Fields for General Terms for CME Writer '23 and Later Releases](https://help.salesforce.com/s/articleView?id=ind.v_contracts_pi_map_fields_for_general_terms_for_cme_winter_23.htm&language=en_US)

## Download Advertising Sales Management Static Resource Files for Winter '25

Download and reorganize the static resource files into folders before you use IDX Workbench to deploy the Advertising Sales Management components to your target org.

### Required Editions

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d100706e290">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d100706e290 ">To access Media Cloud advanced features</td>
                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d100706e290 ">MediaCloudPlus Runtime</td>
              </tr>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d100706e290 ">To create, read, update, and delete Omnistudio components</td>
                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d100706e290 ">Omnistudio Admin</td>
              </tr>
            </tbody>
          </table>

1. From **Setup**, in the Quick Find box, enter Static Resources and select it.
2. Click the **Media\_ASM\_Cards** static resource file and click **View File** to download the file.
3. Similarly, download the **Media\_ASM\_Datapacks**, **Media\_ASM\_DataRaptors**, and **Media\_ASM\_sfdx\_datapacks** static resource files.
4. In your local system, create a folder named IDX\_Workbench, and create a child folder named vlocity.
5. Extract the contents of the Media\_ASM\_Cards ZIP file to the vlocity folder under IDX\_Workbench.
6. Extract the contents of the **Media\_ASM\_Datapacks** ZIP file to the vlocity folder under IDX\_Workbench.
7. Extract the contents of the **Media\_ASM\_DataRaptors** ZIP file to the vlocity folder under IDX\_Workbench.
8. Extract the contents of the **Media\_ASM\_sfdx\_datapacks** ZIP file, and move the salesforce\_sfdx folder under IDX\_Workbench.
9. In the IDX\_Workbench folder, create a file named sfdx-project.json, and copy this code in the file.
    
    ```
    {
    
        "packageDirectories": [
            {
                "path": "salesforce_sfdx",
                "default": true
            }
        ],
        "namespace": "",
        "sfdcLoginUrl": "https://login.salesforce.com",
        "sourceApiVersion": "61.0"
    }
    ```

The folder structure in your local system should look like this.![Static resource files in local system folders](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/resources/images/media_asm_static_resources_file_structure.png)

Your files are now ready to use with IDX Workbench.

## Deploy New and Changed Components in Winter '25

Compare changes between your target org and the Winter '25 components, then deploy the changes by using IDX Workbench.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

Before you begin, thoroughly compare the new and changed components for Winter '25 with the existing customizations in your production org. Salesforce recommends that you use the branching and pull request features of Git to perform the comparison. Take note of the changes that you want to deploy before opening IDX Workbench.

To avoid losing important customizations that you made in Advertising Sales Management, identify and select only your intended changes.

1. Launch the IDX Workbench application, and add the IDX\_Workbench folder from you local system as a new repository.
2. Select the new repository as the source.
    
    If you’re using an org that's set up with static resources, then you can set that org as the source, and migrate components from the source org to your target org.
3. Set up the org that you want to upgrade to the latest version as the target org.
4. After you select the repository in IDX Workbench, go to the repository path.
5. To show hidden files, on your Mac, press **Command + Shift + .**.
6. Move the YAML file that you downloaded earlier to the hidden .vlocity folder in the repository.
7. Go back to IDX Workbench, and click **Cancel**.
8. Click **Edit** and in Configure Workspace, select the repository.
9. In Project, select the YAML file that shows up in the list, and save your changes.
10. In the left pane of IDX Workbench, from the filter, select **Hide Dependencies**, and then from Actions, click **Migrate**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
    
    Note If the migration of any component fails, move only the failed components to Selected datapacks and migrate again.
    
    Migrate the components in this order.
    
    1. Integration Procedures and Data Mappers
    2. Vlocity Cards
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
        
        Note Verify whether all the Flexcards with the prefix `vplAds` or `sfi` are active. If any of the Flexcards with these prefixes aren't active, then activate only those cards. If there's an error in activating the Flexcard, or if the error message indicates that there are missing dependent Flexcards, first activate the dependent Flexcard, and then activate the current one.
    3. Custom Labels
    4. Static Resources
11. [Deploy expression sets and decision matrices](https://help.salesforce.com/s/articleView?id=ind.media_asm_deploy_expression_sets_and_decision_matrices.htm&language=en_US).
12. To ensure that the parameters are in the correct sequence, [edit Flexcard parameters](https://help.salesforce.com/s/articleView?id=ind.media_asm_edit_flexcard_parameters.htm&language=en_US).
13. If necessary, [enable the optimized Fetch Products feature](https://help.salesforce.com/s/articleView?id=ind.media_asm_enable_the_optimized_fetch_products_feature.htm&language=en_US).
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
    
    Note If you've enabled the optimized Fetch Products feature in Summer '24, migrating the Flexcards disables it. Enable the feature again to continue using it.
14. For optimized performance, [enable explicit pricing](https://help.salesforce.com/s/articleView?id=ind.media_asm_about_explicit_pricing.htm&language=en_US).
    
    Skip this step if you've enabled explicit pricing in an earlier release.
15. [Verify the mapping between the order and quote fields](https://help.salesforce.com/s/articleView?id=ind.media_asm_migrate_maintain_advertising_sales_management_object_and_field_mapping.htm&language=en_US).
    
    When a quote is converted to an order, the data from the quote, quote line item, and ad quote line item must be copied to the order, order line item, and ad order line item, respectively.
16. If necessary, [set up associated media bundles](https://help.salesforce.com/s/articleView?id=ind.media_asm_associated_media_bundles_setup.htm&language=en_US).
17. [Set Apex class access from Profiles](https://help.salesforce.com/s/articleView?id=platform.users_profiles_apex_access.htm&type=5&language=en_US) for the Apex classes introduced in this release.

## Major Changes in Advertising Sales Management Winter '25

Here are the major changes made to core components in Advertising Sales Management in Winter '25.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

### Flexcards and Lightning Web Components

- The asmColumns attribute is added to the sfiAdsDataGrid, sfiAdsPrintGrid, sfiAdsRadioGrid, and sfiAdsTvGrid Lightning Web Components. This attribute functions the same as the columns attribute, and is always visible on the Flexcard. Edit the attribute in hosted Flexcards to add custom column configurations to the media planning grid.
- New attributes are added to the sfiAdsDataGrid, sfiAdsPrintGrid, sfiAdsRadioGrid, and sfiAdsTvGrid Lightning Web Components to support the OneTimeCost and OneTimeCostTotal columns on the media plan configuration grid.

### Integration Procedures

- The sfiAds\_AddPlacement, sfiAds\_AddLinearToCart, sfiAds\_PrintAddtoCart, and sfiAds\_RadioAddPlacement integration procedures add digital placements to the media planning grid for different media types. In Winter ‘25, these steps are added to the sfiAds\_AddPlacement integration procedure to support adding associated media products to the media plan configuration grid.
    
    - Product: This step determines if an auto-add rule is triggered. If products are automatically added to the media plan configuration grid, the flag hasAutoAddRules is set to true.
    - MultimediaService: This step extracts, updates, and inserts the ad quote line items for the associated media products.
    - PriceMultimediaLineItems: This step runs pricing for the associated media products bundle.
    - MultimediaServiceResponse: This step returns the paginated response of the associated media bundle.
- The sfiAds\_FetchMediaPlanGridConfiguration integration procedure is updated to include Product Code and Package Code for Business Rules Engine (BRE) grid actions. You need the Product Code and Package Code for adding associated media products to the media planning grid.
- The sfiAds\_GetMediaPlanPlacements integration procedure is updated to include an additional input for isConfigure. This update is required for adding associated media placements to the media plan configuration grid. Here's the updated input field.
    
    ```
    "isConfigure": "==IF(%isConfigure%,"true","false")",
    ```
- The vplAds\_UpdateConfigurePlacements integration procedure now includes these steps to support the addition of associated media products to the media plan configuration grid.
    
    - CalculateAdRequestedQuantity: This step calculates the AdRequestedQuantity based on the DateRangeBasedRateType (for example, CPD and CPW).
    - SetAqlForDateRangeBasedRateType: This step sets variables for the next steps in the integration procedure, according to the DateRangeBasedRateType.
    - SetAql: This step conditionally populates the values for the ad quote line item.
- The vplAds\_UpdateLineItems integration procedure now includes the CalculateQuantityForDateRangeBasedRateType step to support the addition of associated media products to the media plan configuration grid. This step calculates the AdRequestedQuantity according to the DateRangeBasedRateType.

### Custom Settings

- The DateRangeBasedRateType custom setting holds all the date range-based rate types, for example, CPD and CPW. Use comma-separated values for the Text Value field.

### Decision Matrices

- The AdSalesMultiMedia decision matrix configures the product and header defaults for auto-add rules created to add associated products to the media planning grid. The configuration `NONE, NONE, <MediaType>` represents the header-level defaults that apply to all the products for that media type.
- The MediaPlan\_Grid\_Configuration\_Table\_New\_Quote decision matrix contains default values for all associated multimedia products. When you add an associated product to the media plan configuration grid, the media planning grid refers to this decision matrix, and the default values are applied to the products.

### Expression Sets

- The AdSalesMultiMedia expression set extracts product and header level default values from the AdSalesMultiMedia decision matrix when you add the associated multimedia products to the media plan configuration grid.
- The MediaPlan\_Grid\_Configuration\_New\_Quote expression set extracts the line item default actions from the MediaPlan\_Grid\_Configuration\_Table\_New\_Quote decision matrix when you add the associated multimedia products to the media plan configuration grid.

### Apex Classes

- sfiAdsTemplateHandler
- sfiAdsMultiMediaService
- sfiAdsTemplateLineItemBatchCloner

## Components of the Winter '25 Upgrade YAML

The YAML file for an upgrade contains the list of all changed core components in Advertising Sales Management for that particular release. A YAML file lists component types, as well as individual components within each type.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

The Winter '25 upgrade YAML file has these components.

  
| Component | New or existing Component | Description |
| --- | --- | --- |
| DataRaptor/sfiAdsFetchMedCampsFromQuote | Existing | Invoke this component from the Media Campaign record page to fetch the media campaign and account details from Media CampaignId. |
| IntegrationProcedure/sfiAds\_AddLinearToCart | Existing | This component uses Vlocity APIs to add products to the cart, based on customer inputs. |
| IntegrationProcedure/sfiAds\_AddPlacement | Existing | This component uses Media Cloud APIs to insert line items by using PostCartItems and ad quote line items. |
| IntegrationProcedure/sfiAds\_CreateMediaPlanTemplate | Existing | This component saves a quote as a template with the Media Plan Placement record type. This component is updated in this release to save targeting data when you save the quote as a template. |
| IntegrationProcedure/sfiAds\_DigitalCloneLineitems | Existing | This component clones the ad quote line and programmatic placements. |
| IntegrationProcedure/sfiAds\_FetchMediaPlanGridConfiguration | Existing | This component fetches information about the media grid when you create, modify, or revise a quote.. |
| IntegrationProcedure/sfiAds\_GetMediaPlanPlacements | Existing | This component fetches the details of all line items when products are added to the media planning grid. |
| IntegrationProcedure/sfiAds\_PrintAddToCart | Existing | This component adds print ad placements to the media planning grid. |
| IntegrationProcedure/sfiAds\_QLIAddPlacementForTemplate | Existing | This component saves a quote as a template with the Media Plan Placement record type. This component is updated in this release to save targeting data when you save the quote as a template. |
| IntegrationProcedure/sfiAds\_RadioAddPlacement | Existing | This component adds radio ad placements to the media planning grid. |
| IntegrationProcedure/sfiAds\_UpdateLinearLineitems | Existing | This component creates or updates TV quote line items in the media planning grid. This component is updated in this release to support date-based pricing models (such as CPD and CPW). |
| IntegrationProcedure/sfiAds\_UpdatePrintLineitems | Existing | This component updates the ad quote line and related records. This component is updated in this release to support date-based pricing models (such as CPD and CPW). |
| IntegrationProcedure/vlpAds\_UpdateConfigurePlacements | Existing | This component updates the ad quote line and related records. This component is updated in this release to support date-based pricing models (such as CPD and CPW). |
| IntegrationProcedure/vplAds\_UpdateLineItems | Existing | This component creates or updates quote line items in the media planning grid. This component is updated in this release to support date-based pricing models (such as CPD and CPW). |
| labels/CustomLabels.labels | Existing | This component contains all the custom labels introduced in this release. |
| staticresources/adsOmniCss.resource | Existing | This component contains CSS classes that are introduced in this release. |
| VlocityCard/sfiAdsDigitalGrid | Existing | This component shows the digital ad placements in the media planning grid. This component is updated in this release to support auto-add rules. |
| VlocityCard/sfiAdsPrintGrid | Existing | This component shows the print ad placements in the media planning grid. This component is updated in this release to support auto-add rules. |
| VlocityCard/sfiAdsRadioParentGrid | Existing | This component shows the radio ad placements in the media planning grid. This component is updated in this release to support auto-add rules. |
| VlocityCard/sfiAdsTvGrid | Existing | This component shows the TV ad placements in the media planning grid. This component is updated in this release to support auto-add rules. |

After you download the YAML file, you can use it to identify the components that you must deploy to your target org through IDX Workbench.