---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5ee1f69561cb0ebd7cb0c64248a856a02baef36aab39f93e3529a01153219ce3
title: Install Advertising Sales Management Spring '24
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_migrate_migrate_unmanaged_components_from_static_resource_files.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_migrate_migrate_unmanaged_components_from_static_resource_files.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9c3a1e7f6dd0494d55fe5f05b390717ebd91ce8bd03ca4c072037720d217e543
description: If you're performing an installation of this outdated version of Advertising Sales Management, follow these steps.
products:
  - Media
release: "264"
---
# Install Advertising Sales Management Spring '24

If you're performing an installation of this outdated version of Advertising Sales Management, follow these steps.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)

Note Spring '24 is an older version of Advertising Sales Management. To install the latest version, see the current installation instruction for Advertising Sales Management.

Before you begin:

- Install the [Alpha Version of IDX Workbench](http://vlocity.s3-website-us-east-1.amazonaws.com/electron/index-alpha.html). See [Install IDX Workbench](https://help.salesforce.com/s/articleView?id=xcloud.os_install_idx_workbench.htm&type=5&language=en_US).
    
    Salesforce recommends that you use macOS with the Alpha version of IDX Workbench.
- Download the YAML file containing the list of Advertising Sales Management core components for this release. You can download the YAML file from [Deploy Older Releases of Advertising Sales Management](https://help.salesforce.com/s/articleView?id=ind.media_asm_migrate_overview.htm&release=264.0.0&type=5 "Perform a fresh deployment of an older version of Advertising Sales Management.").
- [Update Remote Site Settings for FlexCards](https://help.salesforce.com/s/articleView?id=xcloud.os_manually_update_remote_site_settings_for_flexcards_43272.htm&type=5&language=en_US).
- [Maintain Advertising Sales Management Object and Field Mapping](https://help.salesforce.com/s/articleView?id=ind.media_asm_migrate_maintain_advertising_sales_management_object_and_field_mapping.htm&release=264.0.0&type=5 "When a Quote is converted to an Order, the data from the Quote, Quote Line Item, and Ad Quote Line Items must be copied to the Order, Order Line Item, and Ad Order Item respectively.")
- Download and import the [Advertising Sales Management Relationship Graphs](https://volt.my.salesforce.com/sfc/p/o0000000IKm8/a/Qg000001GrB3/eQx1TpGaK9N5SFYTUOtBdHWDc14ELF0GfePqtedJ7CM) into your org.
    
    - Extract the contents of the Advertising Sales Management Relationship Graphs.
    - In your Salesforce org, navigate to Vlocity Cards, and import each relationship graph from the downloaded folder.
- Download the additional [Spring '24 Metadata Data Pack](https://volt.my.salesforce.com/sfc/p/o0000000IKm8/a/Qg000001GqN3/hsBfwWnpbmg1bfEesKY3Y.9v8USMUdC_dc6J800oPlw).

The static resource files are as follows:

- Media\_ASM\_Cards. All FlexCards related to Advertising Sales Management
- Media\_ASM\_Datapacks. All Integration Procedures, OmniScripts, and other DataPacks
- Media\_ASM\_DataRaptors. All Omnistudio Data Mapper related to Advertising Sales Management
- Media\_ASM\_sfdx\_datapacks. All metadata previously found under the salesforce\_sfdx folder in the unmanaged repository.

To set up Advertising Sales Management, complete the following steps after migrating or upgrading our org to the latest Communications, Media, and Energy managed package. For more information, see [Upgrade Guide for Salesforce Industries Communications, Media, and Energy](https://help.salesforce.com/s/articleView?id=ind.comms_upgrade_guide_for__salesforce_industries_communications__media__and_energy.htm&language=en_US).

1. In your Salesforce instance, click **Settings** and then **Setup**.
2. In Quick Find search for and click **Static Resources**.
3. Click the Media\_ASM\_Cards static resource files, and click **View file** to download the file. Complete this step for the following files: Media\_ASM\_Datapacks, Media\_ASM\_DataRaptors, and Media\_ASM\_sfdx\_datapacks.
4. In your local system, create a folder named **IDX\_Workbench**, and create a child folder named **vlocity**.
5. Extract the contents of the Media\_ASM\_Cards ZIP file to the vlocity folder under IDX\_Workbench.
6. Extract the contents of the Media\_ASM\_Datapacks ZIP file, and merge the contents of the vlocity folder from the expanded folder with the vlocity folder under IDX\_Workbench.
7. Extract the contents of the Media\_ASM\_DataRaptors ZIP file to the vlocity folder under IDX\_Workbench.
8. Extract the contents of the Media\_ASM\_sfdx\_datapacks ZIP file, and move the salesforce\_sfdx folder under IDX\_Workbench.
9. Extract the contents of the additional metadata datapack containing the Spring '24 components, and replace applicable static resource folders with the folders from the datapack.
10. In the IDX\_Workbench folder, create a file named sfdx-project.json, and copy the following code in the file.
    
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
        "sourceApiVersion": "<sourceAPIVersion>"
    }
    ```
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
    
    Note For Spring '24, the Source API version is 59.0.
11. In IDX Workbench, add the IDX\_workbench folder from your local system as a new repository.
12. Select the newly created repository as the source.
    
    If you have an org that was set up using static resources, then you can set that org as the source, and migrate components from the source org to your target org.
13. After you select the repository in IDX Workbench, navigate to the repository path.
14. Display hidden files. On a Mac, press **Command + Shift + .**. On a Windows system, click **View** and then select **Hidden Files**.
15. Copy the YAML file you downloaded earlier and paste them into the hidden **.vlocity** folder in the repository.
16. Go back to IDX Workbench and click **Cancel**.
17. Click the **Edit** icon and in Configure Workspace, select the repository.
18. In **Project**, select the YAML file that shows up in the list, and click **Save**.
19. In the left pane of IDX Workbench, select All changed items, and then from the Actions menu, click Migrate with Dependencies.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
    
    Note If the migration of any or more components fails, move only the failed components to Selected datapacks and migrate with dependencies again.
    
    Migrate the components in the following order:
    
    1. Integration Procedures, Data Mapper, and Apex Classes
    2. Record Types, Fields, Compact Layouts, List View, and Custom Metadata
    3. VlocityPicklist and ObjectClass
    4. AttributeCategory and ObjectLayout
    5. Vlocity Cards
    6. Pricing Plan, Pricebook, Pricing Variable, and Pricelist
    7. System
    8. VlocityUITemplate, VlocityUILayout
    9. Email, report, and reportTypes
    10. CustomLabels, QuickActions, weblink
    11. FlexiPages and PageLayouts
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
        
        Note Before you migrate FlexiPages, ensure that you [Create the KPI Summary Lightning Page](https://help.salesforce.com/s/articleView?id=ind.media_asm_create_the_kpi_summary_lightning_page.htm&release=264.0.0&type=5 "Before you can migrate FlexiPages, create the KPI Summary Lightning Page in your org.").
    12. Tabs, Triggers, Static Resources
    13. OrchestrationPlanDefinition
    14. OrchestrationItemDefinition
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
        
        Note
        
        - Manually [Create the Omnistudio Data Mapper Bundle](https://help.salesforce.com/s/articleView?id=ind.x_media_asm_create_the_dataraptor_bundle.htm&release=264.0.0&type=5 "migrate OrchestrationItemDefinition components, create the Vlocity Data Bundles for the Google Ad Manager orchestration items to work.") in your org before you migrate OrchestrationItemDefinition.
        - Open GAMArchiveLineItemService\_DataPack.json from the OrchestrationItemDefinition, and set the value of %vlocity\_namespace%\_\_RetryPolicy\_\_c to null.
    15. OrchestrationDependencyDefinition
        
        Migrate the OrchestrationDependencyDefinition in the following order (migrate without dependencies):
        
        - GAMPauseOrder - GAMUpdateOrderLineItemService
        - GAMPauseOrder - GAMAddNewLineItemService
        - GAMOrderService - GAMOrderLineItemService
        - GAMOrderLineItemService - GAMLineItemCreativeAssociationService
        - GAMLineItemCreativeAssociationService - GAMApproveOrderService
        - GAMApproveOrderService - GAMActivateOrderLineItemService
        - GAMAddNewLineItemService - GAMAddLineItemCreativeAssociationService
        - GAMAddLineItemCreativeCreativeAssociationService - GAMActivateNewLineItemService
        - GAMActivateorderlineitemservice - GamEnd
        - GAMActivatenewlineitemservice - GamResumeorder
        - GAMStart - GAMPauseorder
        - GAMStart - GAMOrderService
        - Depends on Start
        - Depends on Create Order
    16. OrchestrationQueueAssignmentRule
    17. Document Template
    18. Flows, Workflows, and Approval Process.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
        
        Note When you migrate Approval Processes, replace the name of the user in PartyRelationship\_\_c.Party\_Relationship\_Mapping\_Approval\_Flow.approvalProcess-meta and Account.PartnerAccountApprovalFlow.approvalProcess-meta with a valid user .
    19. Quick Actions
    
    1. Interface Implementation
20. [Add the Contract Status Picklist Values](https://help.salesforce.com/s/articleView?language=en_US&id=ind.v_contracts_add_contract_status_picklist_values_for_cme_spring__22.htm).
21. For the Status field in the Contract object, create a picklist with the values Awaiting, Approval, Negotiating, and Rejected Internally.
22. For the Task field in the Quote workflow, add the picklist value Not Started.
23. For the email alert, ensure that the values in the assigned To and Recipients fields are valid users in the org.
24. If you see errors around Lightning Web Component activation for the following FlexCards, use the [FlexCards Data Pack](https://volt.my.salesforce.com/sfc/p/o0000000IKm8/a/Qg000001Gqrh/niFGVefCHwM1V9UtUESbW6HY1DXvunCjpOMyyo_krII) to deploy them.
    
    - sfiAdsLinearTargeting
    - sfiAdsLinearViewSummaryPagination
    - sfiAdsPrintViewSummaryPagination
    - sfiAdsTvGrid
    - sfiAdsTvGridChild
    - sfiAdsTVKPISummary
    - vplAdsTargetingChildClone
    - vplAdsViewSummaryTab
25. [Deploy Expression Sets and Decision Matrices for Advertising Sales Management Deployment](https://help.salesforce.com/s/articleView?id=ind.media_asm_migrate_deploy_expression_sets_and_decision_matrices.htm&release=264.0.0&type=5 "When deploying Advertising Sales Management, download and deploy expression sets and decision matrices to your target org.").
26. [Edit Flexcard Parameters](https://help.salesforce.com/s/articleView?id=ind.media_asm_edit_flexcard_parameters.htm&release=264.0.0&type=5 "To make sure that the Flexcard parameters are in the correct sequence, edit these Flexcards to include mediaType and osname as attributes.") to ensure that the parameters are in the correct sequence.
27. Set the appropriate field level security for all the fields related to the following Advertising Sales Management objects.
    
    - Ad Quote Line
    - Ad Order Item
    - Ad Space Specification
    - Ad Order Item Creative Size Type
    - Ad Quote Line Creative Size Type
    - Ad Demo Code
    - Ad Quote Line Hiatus
    - Ad Order Line Hiatus
    - Media Channel
    - Ad Creative Size Type