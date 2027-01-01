---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c6410a9578e08212d2d524fee47527995bc9d16cd579a812b76a4c721b41b618
title: Migrate Alert Data to Education Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_migrate_alert_data_to_education_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_migrate_alert_data_to_education_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 61a5b6caf38ad6e1a3a6356aebdd698935095ad0c5e3b652a85c50b80bc2eeb3
description: Use Data Loader and Developer Console to migrate data from the record alert object in your source org to your target (Education Cloud) org.
products:
  - Education
release: "264"
---
# Migrate Alert Data to Education Cloud

Use Data Loader and Developer Console to migrate data from the record alert object in your source org to your target (Education Cloud) org.

Ensure that the required picklist values are available for the Severity field on the Record Alert object. See [Add Picklist Values to Education Cloud Fields](https://help.salesforce.com/s/articleView?id=sfdo.ec_add_picklist_values_to_education_cloud_fields_neworg.htm&release=264.0.0&type=5 "Ensure that the picklist values in the source fields are available in the target (Education Cloud) fields. If the picklist values aren't available, add the missing values manually.").

1. Export record alert data from your source org.
    1. Log in to your source org
    2. From Setup, click **Developer Console**.
    3. Click **Debug**, and then click **Open Execute Anonymous Window**.
    4. Enter and run this code:
        
        ```
        WhatIdTypeExtractorBatch_Alert batchJob = new WhatIdTypeExtractorBatch_Alert();
        Database.executeBatch(batchJob);
        ```
    5. Use Data Loader to export data from the SSH\_Shadow\_sfal\_Alert\_\_c object into a CSV (.csv) file.
2. Import record alert data into your target (Education Cloud) org.
    1. Log in to your target org
    2. Use Data Loader to import the data from the CSV file.
    3. From Setup, click **Developer Console**.
    4. Click **Debug**, and then click **Open Execute Anonymous Window**.
    5. Enter and run this code:
        
        ```
        NewWhatIdUpdateBatch_RecordAlert batchJob = new NewWhatIdUpdateBatch_RecordAlert();
        Database.executeBatch(batchJob,40);
        ```