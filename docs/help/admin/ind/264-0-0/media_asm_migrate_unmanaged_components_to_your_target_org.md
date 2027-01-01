---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 98fb45d7421c0be206538a4957354f1c8981a1f7fe07ea7b28eedab11f879634
title: Migrate Unmanaged Components to your Target Org for Advertising Sales Management Winter '24
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_migrate_unmanaged_components_to_your_target_org.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_migrate_unmanaged_components_to_your_target_org.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ac57d0a877f1ccc434b02ba060a603cad00d85c520a544fa4028c1ce76366823
description: When you are ready to move the components of Advertising Sales Management Winter '24 from the trial org to a target org, use IDX Workbench to begin the migration.
products:
  - Media
release: "264"
---
# Migrate Unmanaged Components to your Target Org for Advertising Sales Management Winter '24

When you are ready to move the components of Advertising Sales Management Winter '24 from the trial org to a target org, use IDX Workbench to begin the migration.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

Before you begin:

- Download the YAML file containing the list of unmanaged components. The YAML file differs according to which version of the Salesforce Industries Communications, Media, and Energy release your target org is running. For the YAML file download link, see [Deploy Older Releases of Advertising Sales Management](https://help.salesforce.com/s/articleView?id=ind.media_asm_migrate_overview.htm&release=264.0.0&type=5 "Perform a fresh deployment of an older version of Advertising Sales Management.").
- [Install IDX Workbench](https://help.salesforce.com/s/articleView?id=xcloud.os_install_idx_workbench.htm&type=5&language=en_US).
    
    IDX Workbench is a desktop application which enables you to migrate Vlocity DataPacks and Salesforce metadata from one org to another.

To migrate unmanaged components to your target org, complete the following steps:

1. [Configure IDX Workbench for Deployment Between Orgs](https://help.salesforce.com/s/articleView?id=xcloud.os_configure_for_deployment_between_orgs.htm&type=5&language=en_US).
    
    While configuring:
    
    - After you select the repository in IDX Workbench, navigate to the repository path.
    - Display hidden files. On a Mac, press **Command + Shift + .**. On a Windows system, click **View** and then select **Hidden Files**.
    - Copy the YAML file you downloaded earlier and paste them into the hidden **.vlocity** folder in the repository.
    - Go back to IDX Workbench and click **Cancel**.
    - Click the **Edit** icon and in Configure Workspace, select the repository.
    - In **Project**, select the YAML file that shows up in the list.
2. Migrate the components from the source org to the target org in the following order:
    
    - Integration Procedures, DataRaptors, and Apex Classes
    - Record Types, Fields, Compact Layouts, List View, and Custom Metadata
    - VlocityPicklist, AttributeCategory, ObjectClass, and ObjectLayout
    - Vlocity Cards
    - OmniScripts
    - Pricing Plan, Pricebook, Pricing Variable, and Pricelist
    - Sample Products and Promotions
    - System, VlocityUITemplate, VlocityUILayout
    - Email, report, and reportTypes
    - Permission sets, permission set groups
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
        
        Note
        
        For a list of custom labels used in Advertising Sales Management Winter '24, see [Advertising Sales Management Winter '24 Custom Labels XML](https://volt.my.salesforce.com/sfc/p/o0000000IKm8/a/Hu000000sap4/5sOyTaZ_N96oEjAT0cBSfckJ1ImMSxtzO4akPD1im1U)
        
        For a list of custom labels used in Advertising Sales Management Summer '23, see[Advertising Sales Management Summer '23 Custom Labels XML](https://volt.my.salesforce.com/sfc/p/o0000000IKm8/a/Hu000000oM3q/3VLOCtoY7uCr3Jiw8k2W4QLYJff.Dov2HFY7_RFmwWo).
    - CustomLabels, QuickActions, weblink
    - Relationship graphs from the Vlocity datapack or OmniScript tabs (Import and Export)
    - FlexiPages and PageLayouts
    - Tabs, Triggers, Static resources
    - OrchestrationPlanDefinition, OrchestrationItemDefinition, OrchestrationDependencyDefinition, and OrchestrationQueueAssignmentRule
    - DocumentTemplate.
        
        Open the Vlocity document template. Open the migrated template and activate it.
    - Workflow
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
        
        Note
        
        Before migrating the workflows, provide the appropriate user in the
        
        - assignedTo tag of the quote workflow
        - recipient tag of the quote workflow
        - recipient tag of the contract workflow
        
        For more information, see [Object Deployment and Comparison Options With IDX Workbench](https://help.salesforce.com/s/articleView?id=xcloud.os_object_deployment_and_comparison_options.htm&type=5&language=en_US).
    - Flows and ApprovalProcess
3. [Migrate decision matrices and expression sets](https://help.salesforce.com/s/articleView?id=ind.media_asm_migration_migrate_decision_matrices_and_expression_sets.htm&language=en_US).

**See Also:**

[Troubleshoot Advertising Sales Management Deployment Errors](https://help.salesforce.com/s/articleView?id=ind.media_asm_troubleshooting_scenarios_and_workarounds.htm&release=264.0.0&type=5 "Here are some common troubleshooting scenarios that can occur while deploying Advertising Sales Management to your target org.")