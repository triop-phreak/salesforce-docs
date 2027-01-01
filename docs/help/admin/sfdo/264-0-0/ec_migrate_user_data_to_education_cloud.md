---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c0a5561bba392f7b072da221edb7bbd4c025f9ba17efaeb6d3d59ba7d98d043f
title: Migrate User Data to Education Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_migrate_user_data_to_education_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_migrate_user_data_to_education_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 49d60b25a864a5fc4db0f49227612c607fdbcb32378fafe6995e144eb88bab9c
description: Use Data Loader to migrate data from the user object in your source org to your target (Education Cloud) org.
products:
  - Education
release: "264"
---
# Migrate User Data to Education Cloud

Use Data Loader to migrate data from the user object in your source org to your target (Education Cloud) org.

1. Log in to your source org.
2. Use Data Loader to export data from the user object into a CSV (.csv) file.
3. Open the CSV file, edit the Profile ID, User Role ID, and Username fields for each record as required, and then save your changes.
4. Log in to your target (Education Cloud) org.
5. Use Data Loader to import the data from the CSV file.
6. Run the Data Processing Engine definition EDA\_to\_EdCloud\_IntOrg\_CoreObjects\_UserRole\_Domain00\_DPE01 again.
    
    This sets up the User fields on the UserRole object in Education Cloud.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note To map the current and new User Role IDs, export the user data from your source and target orgs after data migration, and then match the Developer Name for each record.

SEE ALSO:

- [Using Data Loader](https://developer.salesforce.com/docs/atlas.en-us.dataloader.meta/dataloader/configuring_the_data_loader.htm)