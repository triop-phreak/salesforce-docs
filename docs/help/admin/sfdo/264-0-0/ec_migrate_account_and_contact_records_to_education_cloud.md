---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c4eff7f18cf6e91d4fe833ca49d040922ce568fba4fac8f6921571ca4c3845d3
title: Migrate Account and Contact Records to Education Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_migrate_account_and_contact_records_to_education_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_migrate_account_and_contact_records_to_education_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8957586ef1ea1cd5bc32ea82005bd59bbb8407af2067fea36f4448d30dd90456
description: Convert individual model account and contact records to person account records in Education Cloud.
products:
  - Education
release: "264"
---
# Migrate Account and Contact Records to Education Cloud

Convert individual model account and contact records to person account records in Education Cloud.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note Test these steps in a sandbox org before moving to production. The transformation of the individual data model to person accounts is irreversible.

1. Perform a data backup.
2. Configure your person account record types in the individual record type mapper object.
3. Export and transform all individuals to person accounts.
    
    1. Use Data Loader to export the IDs of all individual accounts.
        
        If you have multiple record types that you want to retain, export accounts by record type and perform these steps for each record type. Export the IDs of these accounts to a CSV file.
        
        Here's a sample query:
        
        ```
        Select Id from Account where recordtype.name = '%Administrative%'
        ```
    2. In the exported CSV file, add a column and title it PersonRecordTypeId.
    3. Add the Person Account Record Type ID in this column for all records.
    
    1. From the object management settings for person accounts, go to Record Types.
    2. Click **Person Account**.
    3. In your browser address bar, copy the ID and paste it into the CSV file.
        
        The ID is 18 digits long and starts with 012.
    4. Similarly, add the Person Account Record Type ID for all records.
4. Use Data Loader to update the account records.
    
    1. Map ID to ID.
    2. Map PersonRecordTypeId to RecordTypeId.
    3. Update accounts by using Data Loader.
        
        These individuals are converted to person accounts.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)
    
    Note To prevent duplication, don't use the insert operation.
5. Validate the converted records.
    1. Export all records to ensure that they are converted to person accounts.
    2. Open a converted record, and view all tabs (such as Relationships) to confirm that your data and relationships are accurate.

SEE ALSO:

- [Enable Person Accounts](https://help.salesforce.com/s/articleview?id=sfdo.ec_enable_person_accounts.htm&type=5)
- [Considerations for Person Account Migration](https://help.salesforce.com/s/articleView?id=sfdo.ec_considerations_for_person_account_migration.htm&release=264.0.0&type=5 "Consider including these steps in your plan before you migrate account and contact records to person account records.")
- [IndividualRecordTypeMapper](https://developer.salesforce.com/docs/atlas.en-us.246.0.health_cloud_object_reference.meta/health_cloud_object_reference/hc_api_mdt_individual_record_type_mapper.htm)
- [Data Loader](https://help.salesforce.com/s/articleview?id=sf.data_loader.htm&type=5)