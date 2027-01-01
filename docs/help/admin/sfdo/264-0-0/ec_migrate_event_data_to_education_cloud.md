---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7667aa886e7089ac11a757e164e3f35f538adc27a086e182301c4a341ab93393
title: Migrate Event Data to Education Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_migrate_event_data_to_education_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_migrate_event_data_to_education_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5c4d90b6487b86f806720e517c3629cf45ee3eb0f8508f22c79661252cd14a8a
description: Use Data Loader and Developer Console to migrate data from the user object in your source org to your target (Education Cloud) org.
products:
  - Education
release: "264"
---
# Migrate Event Data to Education Cloud

Use Data Loader and Developer Console to migrate data from the user object in your source org to your target (Education Cloud) org.

1. Export event data from your source org.
    1. Log in to your source org
    2. From Setup, click **Developer Console**.
    3. Click **Debug**, and then click **Open Execute Anonymous Window**.
    4. Enter and run this code:
        
        ```
        WhatIdTypeExtractorBatch_Event batchJob = new WhatIdTypeExtractorBatch_Event();
        Database.executeBatch(batchJob);
        ```
    5. Use Data Loader to export data from the Shadow\_Event\_\_c object into a CSV (.csv) file.
2. Import event data into your target (Education Cloud) org.
    1. Log in to your target org
    2. Use Data Loader to import the data from the CSV file.
    3. From Setup, click **Developer Console**.
    4. Click **Debug**, and then click **Open Execute Anonymous Window**.
    5. Enter and run this code:
        
        ```
        NewWhatIdUpdateBatch_Event batchJob = new NewWhatIdUpdateBatch_Event();
        Database.executeBatch(batchJob,40);
        ```