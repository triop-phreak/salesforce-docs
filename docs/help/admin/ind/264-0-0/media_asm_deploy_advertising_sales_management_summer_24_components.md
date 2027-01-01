---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ec164e33338a50cfca4e0077f320704cf76714722154f46a14f8ee70f2f93c32
title: Deploy Advertising Sales Management Summer '24 Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_deploy_advertising_sales_management_summer_24_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_deploy_advertising_sales_management_summer_24_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3682e0b6c1e49c930f3a7e3f2011d63468efcc25eb6e7560c76d0ed266e2596e
description: After you download the Advertising Sales Management static resource components, use IDX Workbench to deploy them to your target org.
products:
  - Media
release: "264"
---
# Deploy Advertising Sales Management Summer '24 Components

After you download the Advertising Sales Management static resource components, use IDX Workbench to deploy them to your target org.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

 
| REQUIRED USER PERMISSIONS |   |
| --- | --- |
| To control objects and fields | Media Cloud Base User |
| To access Enterprise Product Catalog (EPC) and Configure, Price, Quote (CPQ) | MediaCloudPlus Runtime |

1. In the IDX Workbench application, add the IDX\_Workbench folder from your local system as a new repository.
2. Select the newly created repository as the source.
3. Set up the target org as the org that you want to upgrade to the latest version.
4. After you select the repository in IDX Workbench, go to the repository path.
5. View hidden files.
    
    To do so, on your Mac, press **Command + Shift + .**.
6. Move the YAML file that you downloaded earlier into the hidden **.vlocity** folder in the repository.
7. Go back to IDX Workbench and click **Cancel**.
8. Click **Edit** and in Configure Workspace, select the repository.
9. In Project, select the YAML file that shows up in the list, and click **Save**.
10. Select **All changed items**, and then from the Actions menu, click **Migrate with Dependencies**.
    
    Deploy the components in this order.
    
    1. Integration Procedures and Omnistudio Data Mapper
    2. RecordTypes, Fields, CompactLyaouts, ListViews, StandardValueSets, CustomLabels,and Custom Metadata
    3. VlocityPicklist and ObjectClass
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
        
        Note Before you deploy ObjectClass components, run the [Install Default Vlocity Objects and Layouts EPC job](https://help.salesforce.com/s/articleView?id=ind.comms_install_default_vlocity_objects_and_layouts.htm&language=en_US).
    4. AttributeCategory and ObjectLayout
    5. Vlocity Cards
        
        Before you activate the Flexcards, [update the Flexcard Object's default Lightning record page to access the Flexcard Designer](https://help.salesforce.com/s/articleView?id=xcloud.os_update_the_flexcard_object_s_default_lightning_record_page_to_access_the_flexcard_designer.htm&type=5&language=en_US). Activate all the deployed Flexcards. If you see an activation error, and if the error message indicates any missing dependent Flexcards, first activate the dependent Flexcard before activating the current one.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
        
        Note Check whether all the Flexcards with the prefix 'vplAds' or 'sfi' are active. If any of the Flexcards with these prefixes isn't active, then activate only those cards. If there's any error in activating the Flexcard, or if the error message indicates that there are missing dependent Flexcards, first activate the dependent Flexcard and then activate the current one.
    6. Omniscripts
        
        After the migration is complete, deactivate the vplAdsMediaPlanDetails Omniscript. In the Outline, Add Placement, and View Summary steps, for vplAdsDisplayTotalCalculatedValue and vplAdsMediaPlanOsNavigation Lightning Web Components, select the option with the namespace `vlocity_cmt__`. Reactivate the Omniscript.
    7. PricingPlan, Pricebook2, and PricingVariable
    8. System
    9. VlocityUITemplate, VlocityUILayout
    10. Email, reports, and reportTypes
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
        
        Note Before you deploy reports, enable **Translation Language Settings** from Setup in your org.
    11. QuickActions and weblinks
    12. FlexiPages and layouts
        
        Before you deploy FlexiPages, for the Status field in the contract object, create a picklist with the values Awaiting Approval, Negotiating, and Rejected Internally. See [Add Contract Status Picklist Values for CME](https://help.salesforce.com/s/articleView?id=ind.v_contracts_add_contract_status_picklist_values_for_cme_winter__23.htm&type=5&language=en_US).
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
        
        Note Before you deploy FlexiPages, ensure that you [create the KPI Summary Lightning page](https://help.salesforce.com/s/articleView?id=ind.media_asm_create_the_kpi_summary_lightning_page.htm&language=en_US).
        
        When you deploy FlexiPages, if you see an error messages related to Flexcards, reactivate the Flexcard specified in the error message, and try again.
    13. Tabs, Triggers, Static Resources
    14. OrchestrationPlanDefinition
    15. OrchestrationItemDefinition
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
        
        Note
        
        - Before you deploy OrchestrationItemDefinition, manually [create the Data Mapper Bundle](https://help.salesforce.com/s/articleView?id=ind.media_asm_create_the_dataraptor_bundle.htm&release=264.0.0&type=5 "Migrate OrchestrationItemDefinition components, create the Vlocity Data Bundles for the Google Ad Manager orchestration items to work.") in your org.
        - If you face an error when you deploy OrchestrationItemDefinition components, then open GAMArchiveLineItemService\_DataPack.json from the OrchestrationItemDefinition, and set the value of %vlocity\_namespace%\_\_RetryPolicy\_\_c to null for those particular components.
    16. OrchestrationDependencyDefinition
        
        Deploy these OrchestrationDependencyDefinition components in this order (without dependencies):
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
        
        Note Deploy all the remaining OrchestrationDependencyDefinition components together.
        
        - GAMPauseOrder - GAMUpdateOrderLineItemService
        - GAMPauseOrder - GAMAddNewLineItemService
        - GAMOrderService - GAMOrderLineItemService
        - GAMOrderLineItemService - GAMLineItemCreativeAssociationService
        - GAMLineItemCreativeAssociationService - GAMApproveOrderService
        - GAMApproveOrderService - GAMActivateOrderLineItemService
        - GAMAddNewLineItemService - GAMAddLineItemCreativeAssociationService
        - GAMAddLineItemCreativeAssociationService- GAMActivateNewLineItemService
        - GAMActivateorderlineitemservice - GamEnd
        - GAMActivatenewlineitemservice - GamResumeorder
        - GAMStart - GAMPauseorder
        - GAMStart - GAMOrderService
    17. OrchestrationQueueAssignmentRule and ManualQueue
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
        
        Note Before you deploy the OrchestrationQueueAssignementRule components, [configure the Order Management (OM) and OM Plus Interfaces](https://help.salesforce.com/s/articleView?id=ind.comms_t_configuring_om_and_om_plus_interfaces_240345.htm&language=en_US).
    18. Document Template
    19. Flows and Workflows
        
        Before you deploy workflows, update the Workflow datapacks with valid usernames in the `assignedTo` and `recipient` tags. These users must exist in your Salesforce org. The Contract Workflow datapack contains two alert flows, which contain three recipient users. Enter a unique username for each recipient.
        
        Before you deploy workflows, for the Task field in the quote workflow, add the picklist value Not Started.
    20. Approval Process
        
        When you deploy Approval Processes, replace the name of the user in PartyRelationship\_\_c.Party\_Relationship\_Mapping\_Approval\_Flow.approvalProcess-meta and Account.PartnerAccountApprovalFlow.approvalProcess-meta with a valid user that exists in your Salesforce org.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
        
        Note If you deployed documentation templates and your flows and approval processes do not work as expected, then open the deployed templates and activate them.
    21. Interface Implementations
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
        
        Note To disable the rounding off feature in your Standard Cart API enabled orgs, activate the CpqPricingVariableCalcHook interface implementation.
11. [Deploy all expression sets and decision matrices](https://help.salesforce.com/s/articleView?id=ind.media_asm_migrate_deploy_expression_sets_and_decision_matrices.htm&language=en_US).
12. [Edit Flexcard parameters](https://help.salesforce.com/s/articleView?id=ind.media_asm_edit_flexcard_parameters.htm&release=264.0.0&type=5 "To make sure that the Flexcard parameters are in the correct sequence, edit these Flexcards to include mediaType and osname as attributes."), to ensure that the parameters are in the correct sequence.
13. If necessary, set up [Actionable Relationship Center (ARC) in Media Cloud](https://help.salesforce.com/s/articleView?id=ind.media_asm_actionable_relationship_center_arc_in_media_cloud.htm&language=en_US).
14. If necessary, enable [explicit pricing](https://help.salesforce.com/s/articleView?id=ind.media_asm_about_explicit_pricing.htm&language=en_US).
15. If necessary, [enable the optimized fetch products feature](https://help.salesforce.com/s/articleView?id=ind.media_asm_enable_the_optimized_fetch_products_feature.htm&language=en_US).
16. Set the appropriate field level security for all the fields related to these objects:
    
    - Ad Buy Server Account
    - Ad Creative Size Type
    - Ad Demo Code
    - Ad Opportunity
    - Ad Order Item
    - Ad Order Item Creative Size Type
    - Ad Order Item Units Split
    - Ad Order Line Ad Target
    - Ad Order Line Hiatus
    - Ad Product Target Category
    - Ad Quote
    - Ad Quote Line
    - Ad Quote Line Ad Target
    - Ad Quote Line Creative Size Type
    - Ad Quote Line Hiatus
    - Ad Quote Line Units Split
    - Ad Server
    - Ad Server Account
    - Ad Server User
    - Ad Space Creative Size Type
    - Ad Space Group Member
    - Ad Space Specification
    - Ad Spec Media Print Issue
    - Ad Target Category
    - Ad Target Category Segment
    - Media Channel
    - Media Content Title
    - Media Print Issue
17. [Assign Lightning pages in your target org](https://help.salesforce.com/s/articleView?id=ind.media_asm_migrate_assign_lightning_pages_in_your_target_org.htm&language=en_US).
18. [Assign page layouts in your target org](https://help.salesforce.com/s/articleView?id=ind.media_asm_migrate_assign_page_layouts_in_your_target_org.htm&release=264.0.0&type=5 "Page layouts define the fields, standard custom buttons, and related lists that a user can view and edit while entering data for a specific object. Assign page layouts for certain objects to fully leverage the features of Advertising Sales Management.").
19. [Update profile settings](https://help.salesforce.com/s/articleView?id=ind.media_asm_update_profile_settings.htm&language=en_US).
20. [Set up pagination](https://help.salesforce.com/s/articleView?id=ind.media_asm_set_up_pagination.htm&release=264.0.0&type=5 "Set up the pagination feature for improved response times from Advertising Sales Management.").
21. When a quote is converted to an order, the data from the quote, quote line item, and ad quote line item must be copied to the order, order line item, and ad order line item, respectively. To ensure the mapping between these fields, see [Maintain Advertising Sales Management Object and Field Mapping](https://help.salesforce.com/s/articleView?id=ind.media_asm_migrate_maintain_advertising_sales_management_object_and_field_mapping.htm&language=en_US).
22. [Disable Lightning Web Security](https://help.salesforce.com/s/articleView?id=ind.media_asm_disable_lightning_web_security.htm&language=en_US).
23. Create RollbackIPChanges and RollbackDRChanges, with the values set to true, from Omni Interaction Configuration under Setup.
24. If necessary, [Create sample product and price data](https://help.salesforce.com/s/articleView?id=ind.media_asm_create_sample_product_and_price_data.htm&language=en_US).