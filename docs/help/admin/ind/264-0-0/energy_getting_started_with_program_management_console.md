---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dbb9d41d7ad2c3f7002d7aed9ea72868455b5898a159f3d6866e5341294ccd8c
title: Set Up Program Management Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_getting_started_with_program_management_console.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_getting_started_with_program_management_console.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 618291d4f7397374eb7a383cf0b71cf67c38e3cf1785f20ac2fd22968527c646
description: Grant permissions, deploy components, and configure your Salesforce org for the Energy & Utilities Program Management Console.
products:
  - Energy and Utilities
release: "264"
---
# Set Up Program Management Console

Grant permissions, deploy components, and configure your Salesforce org for the Energy & Utilities Program Management Console.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/images/icon_note.png)

Note Program Management Console is available only in orgs that use Standard OmniStudio Content and Runtime. For more information, see [Communications, Media, and Energy (CME) Support for OmniStudio Standard Runtime](https://help.salesforce.com/s/articleView?id=ind.cme_support_for_omnistudio_standard_runtime.htm&language=en_US). In **Setup**, under **OmniStudio Settings**, if Managed Package Runtime is turned off, then your org is using Standard OmniStudio Content and Runtime.

The Program Management Console set up process can take a bit of time to fully complete. Refer back to this page to remind you of what tasks you have completed and which ones remain. Be sure to allow ample time for these setup tasks.

Complete the tasks in each of these sections to set up Program Management Console:

- **[Enable Program Management Console Features Admin Permissions](https://help.salesforce.com/s/articleView?id=ind.energy_set_up_licenses_pmc.htm&release=264.0.0&type=5)**  
    Enable features and permissions for Program Management Console.
- **[Edit the Indicator Assignment Object](https://help.salesforce.com/s/articleView?id=ind.energy_add_program_product_field_pmc.htm&release=264.0.0&type=5)**  
    In Program Management Console, the Indicator Assignment object connects to the Indicator Definition object which is used to measure your impact. Add Program Product as a picklist value in the Indicator Assignment Type field to connect it to a Program Product.
- **[Set Up Program Manager User Profile and User](https://help.salesforce.com/s/articleView?id=ind.energy_set_up_user_profile_pmc.htm&release=264.0.0&type=5)**  
    Create a Program Manager user and add the permission sets that allow the program manager to use Program Management Console features. You can assign more permission sets to the program manager or clone the user based on your implementation.
- **[Assign Data Processing Engine Permissions](https://help.salesforce.com/s/articleView?id=ind.energy_assign_data_processing_engine_perms.htm&release=264.0.0&type=5)**  
    Before you deploy Data Processing Engine components, you must assign permission sets to the Analytics Integration User. Clean Energy Programs Management Console uses Data Processing Engine to aggregate or calculate tracking matrices.
- **[Deploy Metadata for Program Management Console](https://help.salesforce.com/s/articleView?id=ind.energy_pmc_deploy_salesforce_datapacks.htm&release=264.0.0&type=5)**  
    Download the Program Management Console SFDX datapacks and deploy them to your Salesforce org.
- **[Post Deployment Steps for Program Management Console](https://help.salesforce.com/s/articleView?id=ind.energy_complete_post_deployment_.htm&release=264.0.0&type=5)**  
    After you deploy the metadata to your org, complete these post deployment steps before you use Program Management Console.
- **[Consider Updating Sharing Settings for Program Management Console](https://help.salesforce.com/s/articleView?id=ind.energy_update_sharing_settings_pmc.htm&release=264.0.0&type=5)**  
    Consider updating your sharing settings to grant access to the objects used by Program Management Console.