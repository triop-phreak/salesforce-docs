---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3f3fea6a9afcc05f528ae718d5c402b1dcf35676b145546720ced0302f234169
title: Deploy Advertising Sales Management Winter '25
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_Deploy_Advertising_Sales_Management_Winter_25.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_Deploy_Advertising_Sales_Management_Winter_25.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: de90c77488758117b8773d8fea905bd353653446588f7675a4a8283403b0b8a8
description: If you're a new customer deploying Advertising Sales Management Winter '25, complete these steps.
products:
  - Media
release: "264"
---
# Deploy Advertising Sales Management Winter '25

If you're a new customer deploying Advertising Sales Management Winter '25, complete these steps.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

- **[Prepare to Deploy Advertising Sales Management Winter '25](https://help.salesforce.com/s/articleView?id=ind.media_asm_Deploy_Advertising_Sales_Management_Winter_25.htm&release=264.0.0&type=5)**  
    Complete these prerequisite steps to set up your target org before you deploy Advertising Sales Management Winter '25.
- **[Download Advertising Sales Management Static Resource Files for Winter '25](https://help.salesforce.com/s/articleView?id=ind.media_asm_Deploy_Advertising_Sales_Management_Winter_25.htm&release=264.0.0&type=5)**  
    Download and reorganize the static resource files into folders before you use IDX Workbench to deploy the Advertising Sales Management components to your target org.
- **[Deploy Advertising Sales Management Winter '25 Components](https://help.salesforce.com/s/articleView?id=ind.media_asm_Deploy_Advertising_Sales_Management_Winter_25.htm&release=264.0.0&type=5)**  
    After you download the Advertising Sales Management static resource components, use IDX Workbench to deploy them to your target org.

## Prepare to Deploy Advertising Sales Management Winter '25

Complete these prerequisite steps to set up your target org before you deploy Advertising Sales Management Winter '25.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: all editions |

 
| REQUIRED USER PERMISSIONS |   |
| --- | --- |
| To access Media Cloud advanced features: | MediaCloudPlus Runtime |
| To create, read, update, and delete Flexcards: | Omnistudio Admin |

Before you deploy Advertising Sales Management Winter '25, perform these steps.

1. If you haven't signed up for automatic upgrades, then manually upgrade your target org to the latest Communications, Media, and Energy managed package.
    
    You can view the latest release version in the [Industries Communications, Media, and Energy Release Summary](https://help.salesforce.com/s/articleView?id=ind.comms_industries_communications__media_and_energy_release_summary.htm&language=en_US).
2. Install the [Alpha version of IDX Workbench](http://vlocity.s3-website-us-east-1.amazonaws.com/electron/index-alpha.html).
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
    
    Note Salesforce recommends that you use MacOS with the Alpha version of IDX Workbench.
3. Make sure that your user profile has all the required permission sets and permission set licenses to complete the Advertising Sales Management deployment.
4. Download the [Advertising Sales Management Winter '25 YAML file](https://volt.my.salesforce.com/sfc/p/o0000000IKm8/a/Qg000001dwl7/nrnbPmS7M.n46BlBlaj07EJAOV_ucuJWIGTLUTS2Y1Q). The YAML file contains the list of Advertising Sales Management core components for this release.
5. [Manually update the Remote Site Settings for Flexcards](https://help.salesforce.com/s/articleView?id=xcloud.os_manually_update_remote_site_settings_for_flexcards_43272.htm&type=5&language=en_US).
6. (Optional) Set up advanced visualizations for account relationships. See [Actionable Relationship Center (ARC) in Media Cloud](https://help.salesforce.com/s/articleView?id=ind.media_asm_Actionable_Relationship_Center_ARC_in_Media_Cloud.htm&language=en_US).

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
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d74705e326">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d74705e326 ">To access Media Cloud advanced features</td>
                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74705e326 ">MediaCloudPlus Runtime</td>
              </tr>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d74705e326 ">To create, read, update, and delete Omnistudio components</td>
                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74705e326 ">Omnistudio Admin</td>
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

## Deploy Advertising Sales Management Winter '25 Components

After you download the Advertising Sales Management static resource components, use IDX Workbench to deploy them to your target org.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

1. In the IDX Workbench application, add the IDX\_Workbench folder from your local system as a new repository.
2. Select the newly created repository as the source.
3. Set up the target org as the org that you want to upgrade to the latest version.
4. After you select the repository in IDX Workbench, go to the repository path.
5. To view hidden files, press **Command + Shift + .** on your Mac.
6. Move the YAML file that you downloaded earlier into the hidden .vlocity folder in the repository.
7. Go back to IDX Workbench and click **Cancel**.
8. Click **Edit** and in **Configure Workspace**n , select the repository.
9. In Project, select the YAML file that shows up in the list, and click **Save**.
10. Select All changed items, and then from the Actions menu, click Migrate with Dependencies.
    
    Deploy all the components in this order:
    
    1. Integration Procedures and DataRaptor
    2. RecordTypes, Fields, CompactLayouts, ListViews, StandardValueSets, CustomLabels, and Custom Metadata.
    3. VlocityPicklist and ObjectClass
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
        
        Note Before you deploy ObjectClass components, run the [Install Default Vlocity Objects and Layout EPC job](https://help.salesforce.com/s/articleView?id=ind.comms_install_default_vlocity_objects_and_layouts.htm&language=en_US).
    4. AttributeCategory and ObjectLayout
    5. Vlocity Cards
        
        Before you activate the Flexcards, [update the Flexcard Object's default Lightning record page to access the Flexcard Designer](https://help.salesforce.com/s/articleView?id=xcloud.os_update_the_flexcard_object_s_default_lightning_record_page_to_access_the_flexcard_designer.htm&type=5&language=en_US). Activate all the deployed Flexcards. If you see an activation error, and if the error message indicates any missing dependent Flexcards, first activate the dependent Flexcard before activating the current one.
        
        Check whether all the Flexcards listed in the YAML file are active. If any of the Flexcards isn't active, then activate only those cards.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
        
        Note If Omnistudio is enabled in your Salesforce org, use [Omnistudio Build Tool to deploy Flexcards](https://help.salesforce.com/s/articleView?id=ind.media_deploy_flexcards_by_using_omnistudio_build_tool.htm&release=264.0.0&type=5 "The Omnistudio Build Tool (formerly Vlocity Build Tool or VBT) is a node.js command-line automation tool that packages and deploys Salesforce data packs in a source-control-friendly format. If Omnistudio is enabled in your Salesforce org, you can use this tool to deploy the Flexcards.").
    6. Omniscripts
        
        After the migration is complete, deactivate the vplAdsMediaPlanDetails Omniscript. In the Outline, Add Placement, and View Summary steps, for vplAdsDisplayTotalCalculatedValue and vplAdsMediaPlanOsNavigation Lightning Web Components, select the option with the namespace vlocity\_cmt\_\_. Reactivate the Omniscript.
    7. PricingPlan, Pricebook2, and PricingVariable
    8. System and catalog
    9. VlocityUITemplate, VlocityUILayout
    10. Email, reports, and reportTypes
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
        
        Note Before you deploy reports, enable Translation Language Settings from Setup in your org.
    11. WebLinks and QuickActions
    12. FlexiPages and layouts
        
        Before you deploy FlexiPages, for the Status field in the contract object, create a picklist with the values Awaiting Approval, Negotiating, and Rejected Internally. See [Add Contract Status Picklist Values for CME](https://help.salesforce.com/s/articleView?id=ind.v_contracts_add_contract_status_picklist_values_for_cme_winter__23.htm&language=en_US).
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
        
        Note Before you deploy FlexiPages, ensure that you [create the KPI Summary Lightning page](https://help.salesforce.com/s/articleView?id=ind.media_asm_Create_the_KPI_Summary_Lightning_Page.htm&language=en_US).
        
        When you deploy FlexiPages, if you see an error message related to Flexcards, reactivate the Flexcard specified in the error message, and try again.
    13. Tabs, Triggers, Static Resources
    14. OrchestrationPlanDefinition
    15. OrchestrationItemDefinition
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
        
        Note Before you begin to deploy OrchestrationItemDefinition, manually [create the Data Mapper bundle](https://help.salesforce.com/s/articleView?id=ind.media_asm_Create_the_DataRaptor_Bundle.htm&language=en_US) in your org.
        
        If you face an error when you deploy OrchestratinItemDefinition components, then open GAMArchiveLineItemService\_DataPack.json from the OrchestrationItemDefinition, and set the value of %vlocity\_namespace%\_\_RetryPolicy\_\_c to null for those particular components.
    16. OrchestrationDependencyDefinition
        
        Deploy these OrchestrationDependencyDefinition components in this order (without dependencies).
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
        
        Note Deploy all the remaining OrchestrationDependencyDefinition components together.
        
        GAMPauseOrder - GAMUpdateOrderLineItemService
        
        GAMPauseOrder - GAMAddNewLineItemService
        
        GAMOrderService - GAMOrderLineItemService
        
        GAMOrderLineItemService - GAMLineItemCreativeAssociationService
        
        GAMLineItemCreativeAssociationService - GAMApproveOrderService
        
        GAMApproveOrderService - GAMActivateOrderLineItemService
        
        GAMAddNewLineItemService - GAMAddLineItemCreativeAssociationService
        
        GAMAddLineItemCreativeAssociationService- GAMActivateNewLineItemService
        
        GAMActivateorderlineitemservice - GamEnd
        
        GAMActivatenewlineitemservice - GamResumeorder
        
        GAMStart - GAMPauseorder
        
        GAMStart - GAMOrderService
    17. OrchestrationQueueAssignmentRule and ManualQueue
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
        
        Note Before you deploy the OrchestrationQueueAssignmentRule components, [configure the Order Management (OM) and OM Plus Interfaces](https://help.salesforce.com/s/articleView?id=ind.comms_t_configuring_om_and_om_plus_interfaces_240345.htm&language=en_US).
    18. Document Template
    19. Flow and Workflows
        
        Before you deploy workflows, update the Workflow datapacks with valid usernames in the assignedTo and recipient tags. These users must exist in your Salesforce org. The Contract Workflow datapack contains two alert flows, which contain three recipient users. Enter a unique username for each recipient.Before you deploy workflows, for the Tark field in the quote workflow, add the picklist value Not Started.
    20. Aproval Process
        
        When you deploy Approval Processes, replace the name of the user in PartyRelationship\_\_c.Party\_Relationship\_Mapping\_Approval\_Flow.approvalProcess-meta and Account.PartnerAccountApprovalFlow.approvalProcess-meta with a valid user that exists in your Salesforce org.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
        
        Note If you deployed documentation templates and your flows and approval processes do not work as expected, then open the deployed templates and activate them.
    21. Interface Implementations
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
        
        Note To disable the rounding off feature in your Standard Cart API enabled orgs, activate the CpqPricingVariableCalcHook interface implementation.
11. [Deploy all expression sets and decision matrices](https://help.salesforce.com/s/articleView?id=ind.media_asm_migrate_Deploy_Expression_Sets_and_Decision_Matrices.htm&language=en_US).
12. [Edit Flexcard parameters](https://help.salesforce.com/s/articleView?id=ind.media_asm_Edit_Flexcard_Parameters.htm&language=en_US), to ensure that the parameters are in the correct sequence.
13. If necessary, set up [Actionable Relationship Center in Media Cloud](https://help.salesforce.com/s/articleView?id=ind.media_asm_Actionable_Relationship_Center_ARC_in_Media_Cloud.htm&language=en_US).
14. For optimized performance, [enable explicit pricing](https://help.salesforce.com/s/articleView?id=ind.media_asm_About_Explicit_Pricing.htm&language=en_US).
15. If necessary, [enable the optimized fetch products feature](https://help.salesforce.com/s/articleView?id=ind.media_asm_Enable_the_Optimized_Fetch_Products_Feature.htm&language=en_US).
16. Set the appropriate field level security for all the fields related to these objects.
    1. Ad Buy Server Account
    2. Ad Creative Size Type
    3. Ad Demo Code
    4. Ad Opportunity
    5. Ad Order Item
    6. Ad Order Item Creative Size Type
    7. Ad Order Item Creative Size Type
    8. Ad Order Line Ad Target
    9. Ad Order Item Units Split
    10. Ad Product Target Category
    11. Ad Quote Ad Quote Line
    12. Ad Quote Line Ad Target
    13. Ad Quote Line Creative Size Type
    14. Ad Quote Line Hiatus
    15. Ad Quote Line Units Split
    16. Ad Server
    17. Ad Server Account
    18. Ad Server User
    19. Ad Space Creative Size Type
    20. Ad Space Group Member
    21. Ad Space Specification
    22. Ad Spec Media Print Issue
    23. Ad Target Category
    24. Ad Target Category Segment
    25. Media Channel
    26. Media Content Title
    27. Media Print Issue
17. [Assign Lightning pages in your target org](https://help.salesforce.com/s/articleView?id=ind.media_asm_migrate_Assign_Lightning_Pages_in_Your_Target_Org.htm&language=en_US).
18. [Assign page layouts in your target org](https://help.salesforce.com/s/articleView?id=ind.media_asm_migrate_Assign_Page_Layouts_in_Your_Target_Org.htm&language=en_US).
19. [Update profile settings](https://help.salesforce.com/s/articleView?id=ind.media_asm_Update_Profile_Settings.htm&language=en_US).
20. [Set up pagination](https://help.salesforce.com/s/articleView?id=ind.media_asm_Set_Up_Pagination.htm&language=en_US).
21. When a quote is converted to an order, the data from the quote, quote line item, and ad quote line item must be copied to the order, order line item, and ad order line item, respectively. To ensure the mapping between these fields, see [Maintain Advertising Sales Management Object and Field Mapping](https://help.salesforce.com/s/articleView?id=ind.media_asm_Maintain_Advertising_Sales_Management_Object_and_Field_Mapping.htm&language=en_US).
22. [Disable Lightning Web Security](https://help.salesforce.com/s/articleView?id=ind.media_asm_Disable_Lightning_Web_Security.htm&language=en_US).
23. Create RollbackIPChanges and RollbackDRChanges, with values set to true, from Omni Interaction Configuration under Setup.
24. If necessary, enable support for associated media bundles.
25. If necessary, [create sample product and price data in your Advertising Sales Management org](https://help.salesforce.com/s/articleView?id=ind.media_asm_Create_Sample_Product_and_Price_Data.htm&language=en_US).