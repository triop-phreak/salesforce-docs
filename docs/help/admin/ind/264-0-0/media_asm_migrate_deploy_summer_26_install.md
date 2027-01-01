---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0afa3775a2861ccbcccc7a682dbe7dd60909d1237e1373f567c35592bc7b9e40
title: Deploy Advertising Sales Management Summer '26 Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_migrate_deploy_summer_26_install.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_migrate_deploy_summer_26_install.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 17ae09c77ba128b6b2308c908e8ba398338de38bc137d33e52c873f6f2637542
description: After you download the Advertising Sales Management static resource components, use IDX Workbench to deploy them to your target org.
products:
  - Media
release: "264"
---
# Deploy Advertising Sales Management Summer '26 Components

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
    2. VlocityPicklist and ObjectClass
        
        Before you deploy ObjectClass components, run the [Install Default Vlocity Objects and Layout EPC job](https://help.salesforce.com/s/articleView?id=ind.comms_install_default_vlocity_objects_and_layouts.htm&language=en_US).
    3. AttributeCategory and ObjectLayout
    4. Vlocity Cards
        
        Before you activate the Flexcards, update the Flexcard Object's default Lightning record page to access the Flexcard Designer. Activate all the deployed Flexcards. If you see an activation error, and if the error message indicates any missing dependent Flexcards, first activate the dependent Flexcard before activating the current one.
        
        Check whether all the Flexcards listed in the YAML file are active. If any of the Flexcards isn't active, then activate only those cards.
        
        If Omnistudio is enabled in your Salesforce org, use the [Omnistudio Build Tool to deploy Flexcards](https://help.salesforce.com/s/articleView?id=ind.media_deploy_flexcards_by_using_omnistudio_build_tool.htm&language=en_US).
    5. Omniscripts
        
        After the migration is complete, deactivate the vplAdsMediaPlanDetails Omniscript. In the Outline, Add Plaement, and View Summary steps, for vplAdsDisplayTotalCalculatedValue and vplAdsMediaPlanOsNavigation Lightning Web Components, select the option with the namespace vlocity\_cmt\_\_. Reactivate the Omniscript.
    6. PricingPlan, Pricebook2, and PricingVariable
    7. System and catalog
    8. VlocityUITemplate, VlocityUILayout
    9. Email, reports, and reportTypes
        
        Before you deploy reports, enable Translation Language Settings from Setup in your org.
    10. WebLinks and QuickActions
    11. FlexiPages and layouts
        
        Before you deploy FlexiPages, for the Status field in the contract object, create a picklist with the values Awaiting Approval, Negotiating, and Rejected Internally. See [Add Contract Status Picklist Values for CME](https://help.salesforce.com/s/articleView?id=ind.v_contracts_add_contract_status_picklist_values_for_cme_winter__23.htm&language=en_US).
        
        Before you deploy FlexiPages, make sure that you [create the KPI Summary Lightning Page](https://help.salesforce.com/s/articleView?id=ind.media_asm_Create_the_KPI_Summary_Lightning_Page.htm&language=en_US).
        
        When you deploy FlexiPages, if you see an error message related to Flexcards, reactivate the Flexcard specified in the error message, and try again.
    12. Tabs, Triggers, Static Resources
    13. OrchestrationPlanDefinition
    14. OrchestrationItemDefinition
        
        Before you begin to deploy OrchestrationItemDefinition components, manually [create the Data Mapper bundle in your org](https://help.salesforce.com/s/articleView?id=ind.media_asm_Create_the_DataRaptor_Bundle.htm&language=en_US). If you face an error when you deploy OrchestrationItemDefinition components, then open GAMArchiveLineItemService\_DataPack.json from the OrchestrationItemDefinition, and set the value of %vlocity\_namespace%\_\_RetryPolicy\_\_c to null for those particular components.
    15. OrchestrationDependencyDefinition
        
        Deploy these OrchestratioDependencyDefinition components in this order (without dependencies). Deploy all the remaining OrchestrationDependencyDefinition components together.
        
        - GAMPauseOrder - GAMUpdateOrderLineItemService
        - GAMPauseOrder - GAMAddNewLineItemService
        - GAMOrderService - GAMOrderLineItemService
        - GAMOrderLineItemService - GAMLineItemCreativeAssociationService
        - GAMLineItemCreativeAssociationService - GAMApproveOrderService
        - GAMApproveOrderService - GAMActivateOrderLineItemService
        - GAMAddNewLineItemService - GAMAddLineItemCreativeAssociationService
        - GAMAddLineItemCreativeAssociationService
        - GAMActivateNewLineItemService
        - GAMActivateorderlineitemservice - GamEnd
        - GAMActivatenewlineitemservice - GamResumeorder
        - GAMStart - GAMPauseorder
        - GAMStart - GAMOrderService
    16. OrchestrationQueueAssignmentRule and ManualQueue
        
        Before you deploy the OrchestrationQueueAssignemtnRule components, [configure the Order Management (OM) and OM Plus Interfaces](https://help.salesforce.com/s/articleView?id=ind.comms_t_configuring_om_and_om_plus_interfaces_240345.htm&language=en_US).
    17. Document Template
    18. Flows and Workflows
        
        Before you deploy workflows, update the Workflow datapacks with valid usernames in the assignedTo and recipient tags. These users must exist in your Salesforce org. The Contract Workflow datapack contains two alert flows, which contain three recipient users. Enter a unique username for each recipient. Before you deploy workflows, for the Task field in the quote workflow, add the picklist value Not Started.
    19. Approval Process
        
        When you deploy Approval Processes, replace the name of the user in PartyRelationship\_\_c.Party\_Relationship\_Mapping\_Approval\_Flow.approvalProcess-meta and Account.PartnerAccountApprovalFlow.approvalProcess-meta with a valid user that exists in your Salesforce org.
        
        If you deployed documentation templates and your flows and approval processes do not work as expected, then open the deployed templates and activate them.
    20. Interface Implementations
        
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