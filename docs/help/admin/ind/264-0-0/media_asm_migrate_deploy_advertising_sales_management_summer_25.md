---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c51e520ad987c4493c5215f7223e03819cca5bc2c9e8aa6d87b5f9f67033b54d
title: Deploy Advertising Sales Management Summer '25
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_migrate_deploy_advertising_sales_management_summer_25.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_migrate_deploy_advertising_sales_management_summer_25.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bca35721b906f70fec2490f134dcdf7ef1ec0ffe1a6336eb55b6ee4e2ed734ce
description: If you're a new customer deploying Advertising Sales Management Summer '25, complete these steps.
products:
  - Media
release: "264"
---
# Deploy Advertising Sales Management Summer '25

If you're a new customer deploying Advertising Sales Management Summer '25, complete these steps.

- **[Prepare to Deploy Advertising Sales Management Summer '25](https://help.salesforce.com/s/articleView?id=ind.media_asm_migrate_deploy_advertising_sales_management_summer_25.htm&release=264.0.0&type=5)**  
    Complete these prerequisite steps to set up your target org before you deploy Advertising Sales Management.
- **[Download Advertising Sales Management Static Resource Files for Summer '25](https://help.salesforce.com/s/articleView?id=ind.media_asm_migrate_deploy_advertising_sales_management_summer_25.htm&release=264.0.0&type=5)**  
    Download and reorganize the static resource files into folders before you use IDX Workbench to deploy the Advertising Sales Management components to your target org.
- **[Deploy Advertising Sales Management Summer '25 Components](https://help.salesforce.com/s/articleView?id=ind.media_asm_migrate_deploy_advertising_sales_management_summer_25.htm&release=264.0.0&type=5)**  
    After you download the Advertising Sales Management static resource components, use IDX Workbench to deploy them to your target org.

## Prepare to Deploy Advertising Sales Management Summer '25

Complete these prerequisite steps to set up your target org before you deploy Advertising Sales Management.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d64193e119">User Permissions
                  Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d64193e119 ">To access Media Cloud advanced features:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d64193e119 ">MediaCloudPlusRuntime</td>

              </tr>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d64193e119 ">To create, read, update, and delete Flexcards:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d64193e119 ">Omnistudio Admin</td>

              </tr>
            </tbody>
          </table>

Before you deploy Advertising Sales Management Spring '25, perform these steps.

1. If you haven't signed up for automatic upgrades, then manually upgrade your target org to the latest Communications, Media, and Energy managed package.
    
    You can view the latest release version in the [Industries Communications, Media, and Energy Release Summary](https://help.salesforce.com/s/articleView?id=ind.comms_industries_communications__media_and_energy_release_summary.htm&language=en_US).
2. Install the [Alpha version of IDX Workbench](http://vlocity.s3-website-us-east-1.amazonaws.com/electron/index-alpha.html).
    
    Salesforce recommends that you use macOS with the Alpha versio of IDX Workbench.
3. Make sure that your user prodile has all the required permission sets and permission set licenses to complete the Advertising Sales Management deployment.
4. Download a Advertising Sales Management Summer '25 YAML file based on whether you use Omnistudio for Managed Packages or Omnistudio:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d64193e193-option" id="d64193e197">Omnistudio for Managed Packages</th><td style="vertical-align:top;" headers="d64193e193-desc d64193e197"><a href="https://volt.my.salesforce.com/sfc/p/#o0000000IKm8/a/Qg000002edEP/MRgBD5kGOiWEVbAruivbkhymvrBMVyL2Kd9LF_ncfkU" target="_blank">YAML file</a></td></tr><tr class=""><th style="vertical-align:top;" headers="d64193e193-option" id="d64193e208">Omnistudio</th><td style="vertical-align:top;" headers="d64193e193-desc d64193e208"><a href="https://volt.my.salesforce.com/sfc/p/o0000000IKm8/a/Qg000002i6uz/a8Q2U_eS9NjCzhty.NHT8lZWgzRb9oPjLFYqqxjHk1U" target="_blank">YAML file</a></td></tr></tbody></table>
    
    The YAML files contain the list of Advertising Sales Management components available in this release.
5. [Manually update the Remote Site Settings for Flexcards](https://help.salesforce.com/s/articleView?id=xcloud.os_manually_update_remote_site_settings_for_flexcards_43272.htm&type=5&language=en_US).
6. (Optional) Set up advanced visualizations for account relationships. See [Actionable Relationship Center (ARC) in Media Cloud](https://help.salesforce.com/s/articleView?id=ind.media_asm_Actionable_Relationship_Center_ARC_in_Media_Cloud.htm&language=en_US).

## Download Advertising Sales Management Static Resource Files for Summer '25

Download and reorganize the static resource files into folders before you use IDX Workbench to deploy the Advertising Sales Management components to your target org.

Advertising Sales Management components are built using the capabilities of either Omnistudio for Managed Packages or Omnistudio. Depending on whether you use Omnistudio for Managed Packages or Omnistudio, you must download either of the relevant static resource files:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d64193e282">Omnistudio Type</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d64193e285">Resource Type</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d64193e288">Static Resource File</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Omnistudio Type" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d64193e282 ">Omnistudio for Managed Packages</td>

                <td data-label="Resource Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d64193e285 ">Flexcards</td>

                <td data-label="Static Resource File" class="slds-cell-wrap" style="vertical-align:top;" headers="d64193e288 ">Media_ASM_Cards</td>

              </tr>
              <tr class="">
                <td data-label="Resource Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d64193e285 ">Data mappers</td>

                <td data-label="Static Resource File" class="slds-cell-wrap" style="vertical-align:top;" headers="d64193e288 ">Media_ASM_DataRaptors</td>

              </tr>
              <tr class="">
                <td data-label="Resource Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d64193e285 ">Data packs</td>

                <td data-label="Static Resource File" class="slds-cell-wrap" style="vertical-align:top;" headers="d64193e288 ">
                  <ul>
                    <li>Media_ASM_Datapacks</li>

                    <li>Media_ASM_sfdx_datapacks</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Omnistudio Type" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d64193e282 ">Omnistudio</td>

                <td data-label="Resource Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d64193e285 ">Flexcards</td>

                <td data-label="Static Resource File" class="slds-cell-wrap" style="vertical-align:top;" headers="d64193e288 ">Media_ASM_OS_Core_RT_Cards</td>

              </tr>
              <tr class="">
                <td data-label="Resource Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d64193e285 ">Data mappers</td>

                <td data-label="Static Resource File" class="slds-cell-wrap" style="vertical-align:top;" headers="d64193e288 ">Media_ASM_OS_Core_RT_DataRaptors</td>

              </tr>
              <tr class="">
                <td data-label="Resource Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d64193e285 ">Data packs</td>

                <td data-label="Static Resource File" class="slds-cell-wrap" style="vertical-align:top;" headers="d64193e288 ">
                  <ul>
                    <li>Media_ASM_OS_Core_RT_Datapacks</li>

                    <li>Media_ASM_OS_Core_RT_sfdx_datapacks</li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>

To learn about the differences between Omnistudio and Omnistudio for Managed Packages, see [Differences Between Omnistudio and Omnistudio for Managed Packages](https://help.salesforce.com/s/articleView?id=xcloud.os_differences_between_omnistudio_and_omnistudio_for_vlocity.htm&language=en_US).

1. From **Setup**, in the Quick Find box, enter Static Resources and select it.
2. Click either **Media\_ASM\_Cards** or **Media\_ASM\_OS\_Core\_RT\_Cards** static resource file and click **View File** to download the file.
3. Similarly, download the other files that you require based on whether you use Omnistudio or Omnistudio for Managed Packages.
4. In your local system, create a folder named IDx Workbench, and create a child folder named vlocity.
5. Extract the contents of the ZIP files that you've downloaded to the vlocity folder under IDX\_Workbench.
6. In the IDX\_Workbench folder, create a file named sfdx-project.json, and copy this code in the file.
    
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
        "sourceApiVersion": "62.0"
    }
    ```
    
    The folder structure in your local system should look like this.
    
    ![Screenshot showing static resource folder structure in local system](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/resources/images/media_asm_static_resources_file_structure.png)

Your files are now ready to use with IDX Workbench.

## Deploy Advertising Sales Management Summer '25 Components

After you download the Advertising Sales Management static resource components, use IDX Workbench to deploy them to your target org.

1. In the IDX Workbench application, add the IDX\_Workbench folder from your local system as a new repository.
2. Select the newly created repository as the source.
3. Set up the target org as the org that you want to upgrade to the latest version.
4. After you select the repository in IDX Workbench, go to the repository path.
5. To view hidden files, press **Command + Shift + .** on your Mac.
6. Move the YAML file that you downloaded earlier into the hidden .vlocity folder in the repository.
7. Go back to IDX Workbench and click **Cancel**.
8. Click **Edit** and in confgiure Workspace, select the repository.
9. In Project, select the YAML file that shows up in the list, and click **Save**.
10. Select **All changed items**, and then from the Actions menu, click **Migrate with Dependencies**.
    
    Deploy all the components in this order.
    
    1. Integration Procedures and DataRaptor
    
    1. RecordTypes, Fields, CompactLayouts, ListViews, StandardValueSets, CustomLabels, and Custom Metadata
    
    1. VlocityPicklist and ObjectClass
        
        Before you deploy ObjectClass components, run the [Install Default Vlocity Objects and Layout EPC job](https://help.salesforce.com/s/articleView?id=ind.comms_install_default_vlocity_objects_and_layouts.htm&language=en_US).
    
    1. AttributeCategory and ObjectLayout
    2. Vlocity Cards
        
        Before you activate the Flexcards, update the Flexcard Object's default Lightning record page to access the Flexcard Designer. Activate all the deployed Flexcards. If you see an activation error, and if the error message indicates any missing dependent Flexcards, first activate the dependent Flexcard before activating the current one.
        
        Check whether all the Flexcards listed in the YAML file are active. If any of the Flexcards isn't active, then activate only those cards.
        
        If Omnistudio is enabled in your Salesforce org, use the [Omnistudio Build Tool to deploy Flexcards](https://help.salesforce.com/s/articleView?id=ind.media_deploy_flexcards_by_using_omnistudio_build_tool.htm&language=en_US).
    3. Omniscripts
        
        After the migration is complete, deactivate the vplAdsMediaPlanDetails Omniscript. In the Outline, Add Plaement, and View Summary steps, for vplAdsDisplayTotalCalculatedValue and vplAdsMediaPlanOsNavigation Lightning Web Components, select the option with the namespace vlocity\_cmt\_\_. Reactivate the Omniscript.
    4. PricingPlan, Pricebook2, and PricingVariable
    5. System and catalog
    6. VlocityUITemplate, VlocityUILayout
    7. Email, reports, and reportTypes
        
        Before you deploy reports, enable Translation Language Settings from Setup in your org.
    8. WebLinks and QuickActions
    9. FlexiPages and layouts
        
        Before you deploy FlexiPages, for the Status field in the contract object, create a picklist with the values Awaiting Approval, Negotiating, and Rejected Internally. See [Add Contract Status Picklist Values for CME](https://help.salesforce.com/s/articleView?id=ind.v_contracts_add_contract_status_picklist_values_for_cme_winter__23.htm&language=en_US).
        
        Before you deploy FlexiPages, make sure that you [create the KPI Summary Lightning Page](https://help.salesforce.com/s/articleView?id=ind.media_asm_Create_the_KPI_Summary_Lightning_Page.htm&language=en_US).
        
        When you deploy FlexiPages, if you see an error message related to Flexcards, reactivate the Flexcard specified in the error message, and try again.
    10. Tabs, Triggers, Static Resources
    11. OrchestrationPlanDefinition
    12. OrchestrationItemDefinition
        
        Before you begin to deploy OrchestrationItemDefinition components, manually [create the Data Mapper bundle in your org](https://help.salesforce.com/s/articleView?id=ind.media_asm_Create_the_DataRaptor_Bundle.htm&language=en_US). If you face an error when you deploy OrchestrationItemDefinition components, then open GAMArchiveLineItemService\_DataPack.json from the OrchestrationItemDefinition, and set the value of %vlocity\_namespace%\_\_RetryPolicy\_\_c to null for those particular components.
    13. OrchestrationDependencyDefinition
        
        Deploy these OrchestratioDependencyDefinition components in this order (without dependencies). Deploy all the remaining OrchestrationDependencyDefinition components together.
        
        GAMPauseOrder - GAMUpdateOrderLineItemService
        
        GAMPauseOrder - GAMAddNewLineItemService
        
        GAMOrderService - GAMOrderLineItemService
        
        GAMOrderLineItemService - GAMLineItemCreativeAssociationService
        
        GAMLineItemCreativeAssociationService - GAMApproveOrderService
        
        GAMApproveOrderService - GAMActivateOrderLineItemService
        
        GAMAddNewLineItemService - GAMAddLineItemCreativeAssociationService
        
        GAMAddLineItemCreativeAssociationService
        
        GAMActivateNewLineItemService
        
        GAMActivateorderlineitemservice - GamEnd
        
        GAMActivatenewlineitemservice - GamResumeorder
        
        GAMStart - GAMPauseorder
        
        GAMStart - GAMOrderService
    14. OrchestrationQueueAssignmentRule and ManualQueue
        
        Before you deploy the OrchestrationQueueAssignemtnRule components, [configure the Order Management (OM) and OM Plus Interfaces](https://help.salesforce.com/s/articleView?id=ind.comms_t_configuring_om_and_om_plus_interfaces_240345.htm&language=en_US).
    15. Document Template
    16. Flows and Workflows
        
        Before you deploy workflows, update the Workflow datapacks with valid usernames in the assignedTo and recipient tags. These users must exist in your Salesforce org. The Contract Workflow datapack contains two alert flows, which contain three recipient users. Enter a unique username for each recipient. Before you deploy workflows, for the Task field in the quote workflow, add the picklist value Not Started.
    17. Approval Process
        
        When you deploy Approval Processes, replace the name of the user in PartyRelationship\_\_c.Party\_Relationship\_Mapping\_Approval\_Flow.approvalProcess-meta and Account.PartnerAccountApprovalFlow.approvalProcess-meta with a valid user that exists in your Salesforce org.
        
        If you deployed documentation templates and your flows and approval processes do not work as expected, then open the deployed templates and activate them.
    18. Interface Implementations
        
        To disable the rounding off feature in your Standard Cart API enabled orgs, activate the CpqPricingVariableCalcHook interface implementation.
11. [Deploy all expression sets and decision matrices](https://help.salesforce.com/s/articleView?id=ind.media_asm_migrate_Deploy_Expression_Sets_and_Decision_Matrices.htm&language=en_US).
12. To make sure that the parameters are in the correct sequence, [edit Flexcard parameters](https://help.salesforce.com/s/articleView?id=ind.media_asm_Edit_Flexcard_Parameters.htm&language=en_US).
13. If necessary, set up [Actionable Relationship Center in Media Cloud](https://help.salesforce.com/s/articleView?id=ind.media_asm_Actionable_Relationship_Center_ARC_in_Media_Cloud.htm&language=en_US).
14. For optimized performance, [enable explicit pricing](https://help.salesforce.com/s/articleView?id=ind.media_asm_About_Explicit_Pricing.htm&language=en_US).
15. Salesforce recommends that you enable the optimized fetch products feature for enhanced performance and user experience.
16. Set the appropriate field level security for all the fields related to these objects.
    1. Ad Buy Server Account
    2. Ad Creative Size Type
    3. Ad Demo Code
    4. Ad Opportunity
    5. Ad Order Item
    6. Ad Order Item Creative Size Type
    7. Ad Order Line Ad Target
    8. Ad Order Items Units Split
    9. Ad Product Target Category
    10. Ad Quote Line
    11. Ad Quote Line Ad Target
    12. Ad Quote Line Creative Size Type
    13. Ad Quote Line Hiatus
    14. Ad Quote Line Units Split
    15. Ad Server
    16. Ad Server Account
    17. Ad Server User
    18. Ad Space Creative Size Type
    19. Ad Space Group Member
    20. Ad Space Specification
    21. Ad Spec Media Print Issue
    22. Ad Target Category
    23. Ad Target Category Segment
    24. Media Channel
    25. Media Content Title
    26. Media Print Issue
17. [Assign Lightning Pages in your target org](https://help.salesforce.com/s/articleView?id=ind.media_asm_migrate_Assign_Lightning_Pages_in_Your_Target_Org.htm&language=en_US).
18. [Assign page layouts in your target org](https://help.salesforce.com/s/articleView?id=ind.media_asm_migrate_Assign_Page_Layouts_in_Your_Target_Org.htm&language=en_US).
19. [Update profile settings](https://help.salesforce.com/s/articleView?id=ind.media_asm_Update_Profile_Settings.htm&language=en_US).
20. [Set up pagination](https://help.salesforce.com/s/articleView?id=ind.media_asm_Set_Up_Pagination.htm&language=en_US).
21. When a quote is converted to an order, the data from the quote, quote line item, and ad quote line item must be copied to the order, order line item, and ad order line item, respectively. To make sure the mapping between these fields is correctly configured, see [Maintain Advertising Sales Management Object and Field Mapping](https://help.salesforce.com/s/articleView?id=ind.media_asm_migrate_maintain_advertising_sales_management_object_and_field_mapping.htm&language=en_US).
22. Disable [Lightning Web Security](https://help.salesforce.com/s/articleView?id=ind.media_asm_Disable_Lightning_Web_Security.htm&language=en_US).
23. Create RollbackIPChanges and RollbackDRChanges, with values set to true, from Omni Interaction Configuration under Setup.
24. If necessary, [create sample product and price data in your Advertising Sales Management org](https://help.salesforce.com/s/articleView?id=ind.media_asm_Create_Sample_Product_and_Price_Data.htm&language=en_US).