---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6958753b5e9d60d1304a457472a38b0ed50dda46f477b0d3f90d2c0553cb0fe9
title: Post-Installation Tasks for Consumer Goods Managed Packages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_admin_install_managed_packages_postreqs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_install_managed_packages_postreqs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c1b983ae87dfb6ad680a81c230ea762e2b4b28951b5f878161d629f050ad1a6f
description: After you install the managed packages, assign permission sets and upload files to Salesforce.
products:
  - Consumer Goods
release: "264"
---
# Post-Installation Tasks for Consumer Goods Managed Packages

After you install the managed packages, assign permission sets and upload files to Salesforce.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)

Note

The Consumer Goods Cloud managed packages are part of the Enhanced Model.

If you use the Consumer Goods Cloud Enhanced Platform Data Model, or you aren't sure which data model your org uses, see [Understand Retail Execution Data Models](https://help.salesforce.com/s/articleView?id=ind.cg_concept_understand_re_models.htm&language=en_US).

- **[Verify the Default Location Record After Managed Package Installation](https://help.salesforce.com/s/articleView?id=ind.cg_concept_managedpackages_setuplocation.htm&release=264.0.0&type=5)**  
    After you install the managed packages, check that the Default Location record is created as part of the installation. The Default location record is required for Visit creation as this record is automatically assigned to the Advanced Visits Place field. The Default Location record must be shared with all internal users in the system.
- **[Explore the Consumer Goods Setup Assistant (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_task_setup_assistant_managed_package.htm&release=264.0.0&type=5)**  
    After you’ve installed the managed packages, you can use the Consumer Goods Setup Assistant for Advance Features tool to perform key setup tasks. Alternatively, you can perform these tasks from Setup in the Consumer Goods app. To use The Consumer Goods Setup Assistant for Advance Features tool, add the Consumer Goods Setup Assistant component to any of your pages, record or app. You can also create a page using the Lightning App Builder and add the component in the new page.
- **[Deploy Additional Metadata for Consumer Goods Cloud Managed Packages](https://help.salesforce.com/s/articleView?id=ind.cg_task_deploying_additional_metadata.htm&release=264.0.0&type=5)**  
    Download unmanaged permission sets and approval processes from the additional metadata folder in Static Resources. Set up approval processes for custom objects; and get object and field permissions for standard and custom objects using the unmanaged permission sets.
- **[Static Resource Files for Consumer Goods Cloud Managed Packages](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_upload_static_resources.htm&release=264.0.0&type=5)**  
    After you download and install managed packages, upload multiple files from Static Resources to Salesforce by using dataloader.io.
- **[Extended Localization Files for Picklist Mapping Extension and Data Type Option](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_import_localization_files.htm&release=264.0.0&type=5)**  
    To get translations for picklist values, import the updated CSV localization files for Mobile App Picklist Mapping Extension and Data Type Option.
- **[Modify Page Layouts for the Offline Mobile App (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_change_page_layout.htm&release=264.0.0&type=5)**  
    Change the page layout for the Content Version, Event, User Setting, and Sales Organization objects, and then assign the user customizations to the required user profiles for the Consumer Goods offline mobile app.
- **[Set Up Consumer Goods Cloud Processing Services](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_pair_processing_service.htm&release=264.0.0&type=5)**  
    To maintain uninterrupted connectivity with and access to the Salesforce org, create a connected app and pair the Salesforce org with the CG Cloud Processing Service.
- **[Consumer Goods Cloud Flows (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_reference_cg_flows.htm&release=264.0.0&type=5)**  
    Automate some of your repetitive business tasks by using Flows. Consumer Goods Clouds out-of-the-box provides Overridable Flows to automate some of the key business workflows that run behind the scenes for ‌uninterrupted Retail Execution. You can use them as-is or create customizations. These Flows are part of the managed package and are initially in an Inactive status. They can be activated according to your requirements. A comprehensive list of Overridable Flows can be found here.