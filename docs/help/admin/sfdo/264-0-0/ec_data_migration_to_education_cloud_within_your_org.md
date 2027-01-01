---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2d235854c1c4853f2370482285a76545d81b2cdda6f2094b8f3f84c90456d1af
title: Data Migration to Education Cloud Within Your Org
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_data_migration_to_education_cloud_within_your_org.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_data_migration_to_education_cloud_within_your_org.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f85bae0ab99db7c46ed345774c54dbeb7fe1fdec1202e430df137bcf2a7e2d2b
description: Use the Data Processing Engine to migrate your data to the Education Cloud data model within your org.
products:
  - Education
release: "264"
---
# Data Migration to Education Cloud Within Your Org

Use the Data Processing Engine to migrate your data to the Education Cloud data model within your org.

The unmanaged packages for data migration to Education Cloud within your org are:

| Data Migration Package | Version | Description |
| --- | --- | --- |
| [EDA Migration Setup](https://login.salesforce.com/packaging/installPackage.apexp?p0=04t6O0000011bm7) | 246.2 | Migrates data from Education Data Architecture, Admissions Connect, and Student Success Hub to Education Cloud within your org. |
| [EDA Migration DPE Definitions](https://login.salesforce.com/packaging/installPackage.apexp?p0=04t6O0000011bmC) | 246.1 | Migrates data from Education Data Architecture to Education Cloud within your org. |
| [SSH Migration DPE Definitions](https://login.salesforce.com/packaging/installPackage.apexp?p0=04t6O0000011bnj) | 246.0 | Migrates data from Student Success Hub to Education Cloud within your org. |
| [AC Migration DPE Definitions](https://login.salesforce.com/packaging/installPackage.apexp?p0=04t6O0000011bo3) | 246.0 | Migrates data from Admissions Connect to Education Cloud within your org. |

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_important.png)

Important BY INSTALLING SFDC MIGRATION PACKAGE, YOU AGREE TO ITS LICENSE AND ALL DISCLAIMERS, STATED IN THE [ANNEXURE](https://help.salesforce.com/s/articleView?id=sfdo.ec_annexure.htm&release=264.0.0&type=5 "Review the terms and conditions of the license required for the use of Education Cloud's Data Migration Kit.") OF THIS DOCUMENT.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note Objects are grouped into clusters based on the data that they represent, and clusters into domains. Each cluster has a unique Data Processing Engine definition. Run the Data Processing Engine definitions sequentially to transform and migrate your data.

For information on how data is mapped in the Data Processing Engine definitions, see:

- [Education Cloud Data Migration Kit – Object Mapping (Same Org)](https://docs.google.com/spreadsheets/d/1ivNOJKXHeU66D5SmsalDgTfHX9Li08uZ/edit?usp=sharing&ouid=104610145866652248877&rtpof=true&sd=true)
- [Education Cloud Data Migration Kit – Field Mapping](https://docs.google.com/spreadsheets/d/1sh56D2mgO0OYb0WD_0SO-tm-XwUgZZyy/edit?usp=drive_link&ouid=104610145866652248877&rtpof=true&sd=true)

- **[Prerequisites for Data Migration Within Your Org](https://help.salesforce.com/s/articleView?id=sfdo.ec_prerequisites_for_data_migration_within_your_org.htm&release=264.0.0&type=5)**  
    Turn on features, set up permissions, and create the records and custom fields required for data migration to Education Cloud within your org.
- **[Install the Migration Packages in Your Org](https://help.salesforce.com/s/articleView?id=sfdo.ec_install_the_migration_packages_in_your_org.htm&release=264.0.0&type=5)**  
    Install the unmanaged packages in the org where the migration is to be performed.
- **[Use the Guided Flow for Migration to Education Cloud](https://help.salesforce.com/s/articleView?id=sfdo.ec_use_the_guided_flow_for_migration_to_education_cloud.htm&release=264.0.0&type=5)**  
    Use the guided flow to ensure that you complete the migration steps in the right sequence.
- **[Migrate Account and Contact Records to Education Cloud](https://help.salesforce.com/s/articleView?id=sfdo.ec_migrate_account_and_contact_records_to_education_cloud.htm&release=264.0.0&type=5)**  
    Convert individual model account and contact records to person account records in Education Cloud.
- **[Run the Data Processing Engine Definitions](https://help.salesforce.com/s/articleView?id=sfdo.ec_run_the_data_processing_engine_definitions.htm&release=264.0.0&type=5)**  
    Run the Data Processing Engine definitions for each cluster sequentially to migrate your data. After each run, confirm the accuracy of the migrated data before you proceed to the next cluster.
- **[Validate the Migrated Data](https://help.salesforce.com/s/articleView?id=sfdo.ec_validate_the_migrated_data.htm&release=264.0.0&type=5)**  
    Plan and test the migrated data to ensure its accuracy and completeness.
- **[Delete the Migration Files](https://help.salesforce.com/s/articleView?id=sfdo.ec_delete_the_migration_files.htm&release=264.0.0&type=5)**  
    After you complete the migration, you can uninstall the migration packages to delete all custom fields and files from the packages that are no longer required.