---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a6f3c3d7c77bc56964e8907833859bae5e86dcdc1641768061c22e31265e0c5a
title: Upgrade Unmanaged Components for Advertising Sales Management from Winter '24 to Spring '24
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_migrate_unmanaged_components_from_status_resource_files.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_migrate_unmanaged_components_from_status_resource_files.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f9466f3be851bcf45a7cf2115cb02085ba3f18158d2aff81a73c541a45273ba7
description: From the Spring '24 release and later, all unmanaged components are packaged as separate static resource files within the managed package. Complete these steps to upgrade from Winter '24 to Spring '24.
products:
  - Media
release: "264"
---
# Upgrade Unmanaged Components for Advertising Sales Management from Winter '24 to Spring '24

From the Spring '24 release and later, all unmanaged components are packaged as separate static resource files within the managed package. Complete these steps to upgrade from Winter '24 to Spring '24.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

Before you begin,

- Install the [Alpha version of IDX Workbench](http://vlocity.s3-website-us-east-1.amazonaws.com/electron/index-alpha.html). See [Install IDX Workbench](https://help.salesforce.com/s/articleView?id=xcloud.os_install_idx_workbench.htm&type=5&language=en_US).
- Download the YAML file containing the list of Advertising Sales Management core components for this release. See [Upgrade Older Releases of Advertising Sales Management](https://help.salesforce.com/s/articleView?id=ind.media_asm_upgrade_overview.htm&release=264.0.0&type=5 "If you are already running Advertising Sales Management on your org, and you want to upgrade from an older release to a newer release, here's how to do that.").
- [Update Remote Site Settings for FlexCards](https://help.salesforce.com/s/articleView?id=xcloud.os_manually_update_remote_site_settings_for_flexcards_43272.htm&type=5&language=en_US).
- [Maintain Advertising Sales Management Object and Field Mapping](https://help.salesforce.com/s/articleView?id=ind.media_asm_migrate_maintain_advertising_sales_management_object_and_field_mapping.htm&release=264.0.0&type=5 "When a Quote is converted to an Order, the data from the Quote, Quote Line Item, and Ad Quote Line Items must be copied to the Order, Order Line Item, and Ad Order Item respectively.")
- Download the [Advertising Sales Management Relationship Graphs](https://volt.my.salesforce.com/sfc/p/o0000000IKm8/a/Qg000000eTsv/K_N3jwWzWuYCQk4Mv4yAEqYQ.dLRdDMJ9smyhlsqm08).

The static resource files are as follows:

- Media\_ASM\_Cards. All FlexCards related to Advertising Sales Management
- Media\_ASM\_Datapacks. All Integration Procedures, OmniScripts, and other Datapacks
- Media\_ASM\_DataRaptors. All Omnistudio Data Mapper related to Advertising Sales Management
- Media\_ASM\_sfdx\_datapacks. All metadatapreviously found under the salesforce\_sfdx folder in the unmanaged repository

To set up Advertising Sales Management, complete the following steps after migrating and upgrading your org to the latest version.

1. Click **Settings** and then **Setup**.
2. In Quick Find search for and click **Static Resources**.
3. Click the Media\_ASM\_Cards status resource file, and click **View file** to download the file. Complete this step for the following files: Media\_ASM\_Datapacks, Media\_ASM\_DataRaptors, and Media\_ASM\_sfdx\_datapacks.
4. In your local system, create a folder named **IDX\_Workbench**, and create a child folder named **vlocity**.
5. Extract the contents of the Media\_ASM\_Cards ZIP file to the vlocity folder under IDX\_Workbench.
6. Extract the contents of the Media\_ASM\_Datapacks ZIP file, and merge the contents of the vlocity folder from the expanded folder with the vlocity folder under IDX\_Workbench.
7. Extract the contents of the Media\_ASM\_DataRaptors ZIP file to the vlocity folder under IDX\_Workbench.
8. Extract the contents of the Media\_ASM\_sfdx\_datapacks ZIP file, and move the salesforce\_sfdx folder under IDX\_Workbench.
9. In the IDX\_Workbench folder, create a file named sfdx-project.json, and copy the following code in the file.
    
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
        "sourceApiVersion": "59.0"
    }
    ```
10. In IDX Workbench, add the IDX\_Workbench folder from your local system as a new repository.
11. Select the newly created repository as the source.
12. After you select the repository in IDX Workbench, navigate to the repository path.
13. Display hidden files. On a Mac, press **Command + Shift + .**. On a Windows system, click **View** and then select **Hidden Files**.
14. Copy the YAML file you downloaded earlier and paste them into the hidden **.vlocity** folder in the repository.
15. Go back to IDX Workbench and click **Cancel**.
16. Click the **Edit** icon and in Configure Workspace, select the repository.
17. In **Project**, select the YAML file that shows up in the list, and click **Save**.
18. In the left pane of IDX Workbench, select All changed items, and then from the Actions menu, click Migrate with Dependencies.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
    
    Note if the migration of any or more components fails, move only the failed components to Selected datapacks and migrate with dependencies again.
    
    Deploy the components in the following order.
    
    1. Integration Procedures, Data Mapper, and Apex Classes
    2. Record Types, Fields, Compact Layouts, List View, and Custom Metadata
    3. Vlocity Picklist, Attribute Category, ObjectClass, and ObjectLayout
    4. Vlocity Cards
    5. OmniScripts
        
        After the migration is complete, in the Outline, Add Placement, and View Summary steps, prefix the name of the vplAdsDisplayTotalCalculatedValue and vplAdsMediaPlanOsNavigation Lightning Web Components with the namespace "Vlocity\_cmt\_\_".
    6. Pricing Plan, Pricebook, Pricing Variable, and Pricelist
    7. System, VlocityUITemplate, VlocityUILayout
    8. Email, report, and reportTypes
    9. CustomLabels, QuickActions, weblink
    10. FlexiPages and PageLayouts
    11. Tabs, Triggers, Static Resources
    12. OrchestrationPlanDefinition, OrchestrationItemDefinition, OrchestrationDependencyDefinition, and OrchestrationQueueAssignmentRule
    13. Document Template. Open the migrated template and activate it.
    14. Flows and Approval Process
19. Deploy Workflows using the Salesforce Command Line Interface.
20. Add all the attributes and Lightning Web Components in a new cards to successfully activate the card. See [Activate FlexCards Post Migration for Advertising Sales Management](https://help.salesforce.com/s/articleView?id=ind.media_asm_migrate_deploy_flexcards_post_migration.htm&release=264.0.0&type=5 "The Advertising Sales Management grid relies almost entirely on FlexCards for the grid configurations. The Lightning Web Components accept columns as attributes with configured JSON values. In the Spring '24 release, the session variables with the JSON values have been removed, and are passed directly to the Lightning Web Components, as an attribute value.").
21. [Deploy Expression Sets and Decision Matrices for Advertising Sales Management Upgrade](https://help.salesforce.com/s/articleView?id=ind.media_asm_deploy_expression_sets_and_decision_matrices.htm&release=264.0.0&type=5 "Manually download and deploy expression sets and decision matrices to your target org.").
22. [Edit Flexcard Parameters](https://help.salesforce.com/s/articleView?id=ind.media_asm_edit_flexcard_parameters.htm&release=264.0.0&type=5 "To make sure that the Flexcard parameters are in the correct sequence, edit these Flexcards to include mediaType and osname as attributes."), to ensure that the parameters are in the correct sequence.
23. Set the appropriate field level security for all the fields related to the following objects:
    1. Ad Quote Line
    2. Ad Order item
    3. Ad Space Specification
    4. Ad Order Item Creative Size Type
    5. Ad Quote Line Creative Size Type
    6. Ad Demo Code
    7. Ad Quote Line Hiatus
    8. Ad Order Line Hiatus