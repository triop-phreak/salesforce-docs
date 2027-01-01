---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: efcb0a09379083a83988cf3fb09785edb1c0ff63949ef9d03e2da05e17324871
title: Data Migration to Education Cloud in a New Org
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_data_migration_to_education_cloud_in_a_new_org.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_data_migration_to_education_cloud_in_a_new_org.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 33ab5b32df76d9d8a4217d495f38c05ae3c07478803d2f5e877b641059bf041a
description: Use the Data Processing Engine to migrate your data to the Education Cloud data model in a new org.
products:
  - Education
release: "264"
---
# Data Migration to Education Cloud in a New Org

Use the Data Processing Engine to migrate your data to the Education Cloud data model in a new org.

The unmanaged packages for data migration to Education Cloud in a new org are:

| Data Migration Package | Version | Description |
| --- | --- | --- |
| [EDA Migration Apex Classes Setup](https://login.salesforce.com/packaging/installPackage.apexp?p0=04t4U000000PJhJ) | 248.2 | Deploys the Apex classes and custom shadow objects in your source org. |
| [EDA Migration Shadow Objects](https://login.salesforce.com/packaging/installPackage.apexp?p0=04t4U000000PJhT) | 248.2 | Deploys the record types, custom fields, shadow objects, Apex classes, static resource (SDL) files, and Visualforce pages for the guided flow in your source org. |
| [Org to Org - EDA Migration DPE Definitions](https://login.salesforce.com/packaging/installPackage.apexp?p0=04t4U000000t7KF) | 260 | Deploys the Data Processing Engine definitions in your target (Education Cloud) org. |

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_important.png)

Important BY INSTALLING SFDC MIGRATION PACKAGE, YOU AGREE TO ITS LICENSE AND ALL DISCLAIMERS, STATED IN THE [ANNEXURE](https://help.salesforce.com/s/articleView?id=sfdo.ec_annexure.htm&release=264.0.0&type=5 "Review the terms and conditions of the license required for the use of Education Cloud's Data Migration Kit.") OF THIS DOCUMENT.

For information on how data is mapped in the Data Processing Engine definitions, see:

- [Education Cloud Data Migration Kit – Object Mapping (New Org)](https://docs.google.com/spreadsheets/d/1KrDH-_mQ-gGQKNwUb-mpUQ6eYwOnJQA6/edit?usp=sharing&ouid=104610145866652248877&rtpof=true&sd=true)
- [Education Cloud Data Migration Kit – Field Mapping](https://docs.google.com/spreadsheets/d/1sh56D2mgO0OYb0WD_0SO-tm-XwUgZZyy/edit?usp=sharing&ouid=104610145866652248877&rtpof=true&sd=true)

- **[Prerequisites for Data Migration to a New Org](https://help.salesforce.com/s/articleView?id=sfdo.ec_prerequisites_for_data_migration_to_a_new_org.htm&release=264.0.0&type=5)**  
    Turn on features, set up permissions, and create the records and custom fields required for data migration to Education Cloud in a new org.
- **[Install the Migration Packages in Your Source and Target Orgs](https://help.salesforce.com/s/articleView?id=sfdo.ec_install_the_migration_packages_in_your_source_and_target_orgs.htm&release=264.0.0&type=5)**  
    Install the unmanaged packages in the source org from where your data is to be migrated.
- **[Use the Guided Flow for Migration to Education Cloud](https://help.salesforce.com/s/articleView?id=sfdo.ec_use_the_guided_flow_for_migration_to_education_cloud_neworg.htm&release=264.0.0&type=5)**  
    Use the guided flow to ensure that you complete the migration steps in the right sequence.
- **[Run the Data Processing Engine Definitions](https://help.salesforce.com/s/articleView?id=sfdo.ec_run_the_data_processing_engine_definitions_neworg.htm&release=264.0.0&type=5)**  
    Run the Data Processing Engine definitions sequentially to migrate your data. After each run, confirm the accuracy of the migrated data before you proceed to run the next definition.
- **[Use Data Loader to Extract and Load Data](https://help.salesforce.com/s/articleView?id=sfdo.ec_use_data_loader_to_extract_and_load_data.htm&release=264.0.0&type=5)**  
    Download the required SDL files and then use Data Loader to extract and load your data into the target shadow objects.
- **[Migrate User Data to Education Cloud](https://help.salesforce.com/s/articleView?id=sfdo.ec_migrate_user_data_to_education_cloud.htm&release=264.0.0&type=5)**  
    Use Data Loader to migrate data from the user object in your source org to your target (Education Cloud) org.
- **[Migrate Event Data to Education Cloud](https://help.salesforce.com/s/articleView?id=sfdo.ec_migrate_event_data_to_education_cloud.htm&release=264.0.0&type=5)**  
    Use Data Loader and Developer Console to migrate data from the user object in your source org to your target (Education Cloud) org.
- **[Migrate Task Data to Education Cloud](https://help.salesforce.com/s/articleView?id=sfdo.ec_migrate_task_data_to_education_cloud.htm&release=264.0.0&type=5)**  
    Use Data Loader and Developer Console to migrate data from the task object in your source org to your target (Education Cloud) org.
- **[Migrate Alert Data to Education Cloud](https://help.salesforce.com/s/articleView?id=sfdo.ec_migrate_alert_data_to_education_cloud.htm&release=264.0.0&type=5)**  
    Use Data Loader and Developer Console to migrate data from the record alert object in your source org to your target (Education Cloud) org.
- **[Migrate Data to New Record Types in Education Cloud](https://help.salesforce.com/s/articleView?id=sfdo.ec_migrate_data_to_new_record_types_in_education_cloud.htm&release=264.0.0&type=5)**  
    If required, you can migrate account and case data from your source org to new record types in Education Cloud.