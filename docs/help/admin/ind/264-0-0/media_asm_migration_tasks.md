---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f5d200e9098872e87362ad3c9d95dec0b7eb050ab8ff441b5d617d9d028504b1
title: Deploy and Upgrade Task Reference for Advertising Sales Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_migration_tasks.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_migration_tasks.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 973f8d5eef2490a921f107cc13e8e9f8c3f58c9268536f0f07e21a648bf6dfb1
description: The deployment or upgrade tasks you perform for Advertising Sales Management depend on the version of your target org.
products:
  - Media
release: "264"
---
# Deploy and Upgrade Task Reference for Advertising Sales Management

The deployment or upgrade tasks you perform for Advertising Sales Management depend on the version of your target org.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)

Note The tasks listed in this section do not apply to all release versions of Advertising Sales Management. Review the deployment or upgrade instructions for the version you wish to deploy or upgrade first.

- **[Deploy Flexcards by Using Omnistudio Build Tool](https://help.salesforce.com/s/articleView?id=ind.media_deploy_flexcards_by_using_omnistudio_build_tool.htm&release=264.0.0&type=5)**  
    The Omnistudio Build Tool (formerly Vlocity Build Tool or VBT) is a node.js command-line automation tool that packages and deploys Salesforce data packs in a source-control-friendly format. If Omnistudio is enabled in your Salesforce org, you can use this tool to deploy the Flexcards.
- **[Maintain Advertising Sales Management Object and Field Mapping](https://help.salesforce.com/s/articleView?id=ind.media_asm_migrate_maintain_advertising_sales_management_object_and_field_mapping.htm&release=264.0.0&type=5)**  
    When a Quote is converted to an Order, the data from the Quote, Quote Line Item, and Ad Quote Line Items must be copied to the Order, Order Line Item, and Ad Order Item respectively.
- **[Edit Flexcard Parameters](https://help.salesforce.com/s/articleView?id=ind.media_asm_edit_flexcard_parameters.htm&release=264.0.0&type=5)**  
    To make sure that the Flexcard parameters are in the correct sequence, edit these Flexcards to include mediaType and osname as attributes.
- **[Create the Omnistudio Data Mapper Bundle](https://help.salesforce.com/s/articleView?id=ind.x_media_asm_create_the_dataraptor_bundle.htm&release=264.0.0&type=5)**  
    migrate OrchestrationItemDefinition components, create the Vlocity Data Bundles for the Google Ad Manager orchestration items to work.
- **[Create the KPI Summary Lightning Page](https://help.salesforce.com/s/articleView?id=ind.media_asm_create_the_kpi_summary_lightning_page.htm&release=264.0.0&type=5)**  
    Before you can migrate FlexiPages, create the KPI Summary Lightning Page in your org.
- **[Deploy Expression Sets and Decision Matrices for Advertising Sales Management Deployment](https://help.salesforce.com/s/articleView?id=ind.media_asm_migrate_deploy_expression_sets_and_decision_matrices.htm&release=264.0.0&type=5)**  
    When deploying Advertising Sales Management, download and deploy expression sets and decision matrices to your target org.
- **[Disable Lightning Web Security for Advertising Sales Management](https://help.salesforce.com/s/articleView?id=ind.media_asm_disable_lightning_web_security.htm&release=264.0.0&type=5)**  
    Lightning Web Security secures your Lightning web components. To customize Advertising Sales Management, you must first disable Lightning Web Security.
- **[Prepare Your Target Org for Advertising Sales Management Winter '24](https://help.salesforce.com/s/articleView?id=ind.media_asm_prepare_your_target_org.htm&release=264.0.0&type=5)**  
    Before you can migrate Advertising Sales Management Winter '24 from your trial org to your target org, as a System Administrator, you must first prepare your target org.
- **[Migrate Unmanaged Components to your Target Org for Advertising Sales Management Winter '24](https://help.salesforce.com/s/articleView?id=ind.media_asm_migrate_unmanaged_components_to_your_target_org.htm&release=264.0.0&type=5)**  
    When you are ready to move the components of Advertising Sales Management Winter '24 from the trial org to a target org, use IDX Workbench to begin the migration.
- **[Update Record Type Settings for Advertising Sales Management Winter '24](https://help.salesforce.com/s/articleView?id=ind.media_asm_update_profile_settings.htm&release=264.0.0&type=5)**  
    Update the profile settings for your System Administrator profile to display specific standard record types for Opportunities.
- **[Assign Lightning Pages in Your Target Org for Advertising Sales Management Winter '24](https://help.salesforce.com/s/articleView?id=ind.media_asm_migrate_assign_lightning_pages_in_your_target_org.htm&release=264.0.0&type=5)**  
    A Lightning record page is a collection of several components within a single web page. You must manually assign the correct Lightning page to the Media Channel, Opportunity, Quote, and Contract objects to make sure that each object has its unique record page and to fully leverage the features of Advertising Sales Management.
- **[Assign Page Layouts in Your Target Org for Advertising Sales Management Winter '24](https://help.salesforce.com/s/articleView?id=ind.media_asm_migrate_assign_page_layouts_in_your_target_org.htm&release=264.0.0&type=5)**  
    Page layouts define the fields, standard custom buttons, and related lists that a user can view and edit while entering data for a specific object. Assign page layouts for certain objects to fully leverage the features of Advertising Sales Management.
- **[Assign the Language Field Picklist to English for Advertising Sales Management Winter '24](https://help.salesforce.com/s/articleView?id=ind.media_asm_assign_the_language_field_picklist_to_english.htm&release=264.0.0&type=5)**  
    As part of migrating your Advertising Sales Management Winter '24 org, ensure that English has been selected as the default value for the master picklist. You can do this from the Object Manager.
- **[Disable Bulk Attribute Updates for Advertising Sales Management](https://help.salesforce.com/s/articleView?id=ind.media_asm_disable_bulk_attribute_updates.htm&release=264.0.0&type=5)**  
    In an Advertising Sales Management org running the Salesforce Industries Communications, Media, and Energy 242.7 release or later, bulk attribute updates are enabled by default. With this feature, you can update multiple attributes for a single placement at a time.
- **[Update OmniStudio FlexCards for Advertising Sales Management](https://help.salesforce.com/s/articleView?id=ind.media_asm_update_flexcards.htm&release=264.0.0&type=5)**  
    After you've migrated your Advertising Sales Management components, you must update the sequence of the OmniStudio FlexCard attributes for each media type, to parse the Configure Media Placements grid configuration.
- **[Activate FlexCards Post Migration for Advertising Sales Management](https://help.salesforce.com/s/articleView?id=ind.media_asm_migrate_deploy_flexcards_post_migration.htm&release=264.0.0&type=5)**  
    The Advertising Sales Management grid relies almost entirely on FlexCards for the grid configurations. The Lightning Web Components accept columns as attributes with configured JSON values. In the Spring '24 release, the session variables with the JSON values have been removed, and are passed directly to the Lightning Web Components, as an attribute value.
- **[Deploy Expression Sets and Decision Matrices for Advertising Sales Management Upgrade](https://help.salesforce.com/s/articleView?id=ind.media_asm_deploy_expression_sets_and_decision_matrices.htm&release=264.0.0&type=5)**  
    Manually download and deploy expression sets and decision matrices to your target org.
- **[Set Field-Level Permissions for Advertising Sales Management Objects](https://help.salesforce.com/s/articleView?id=ind.media_asm_set_field-level_permissions_for_objects.htm&release=264.0.0&type=5)**  
    Ensure that you've set field-level permissions for the Requested Splits, Max Duration, and Skippable fields in the Ad Quote Line object.
- **[Migrate Unmanaged Components to your Target Org for Advertising Sales Management Upgrade](https://help.salesforce.com/s/articleView?id=ind.media_asm_upgrade_migrate_unmanaged_components.htm&release=264.0.0&type=5)**  
    When you are ready to move the components of Advertising Sales Management from the trial org to a target org, you can start the migration using IDX Workbench.
- **[Set the DecisionMatrix Parameter Value for Your Advertising Sales Management Default Pricing Plan](https://help.salesforce.com/s/articleView?id=ind.media_asm_set_the_decisionmatrix_parameter_value.htm&release=264.0.0&type=5)**  
    Follow these steps to set the value of the DecisionMatrix Parameter in your Default Pricing Plan to false.