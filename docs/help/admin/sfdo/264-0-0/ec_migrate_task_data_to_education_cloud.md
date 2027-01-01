---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3364c27e702fd65bc49d4cb059c46460813179a12e3da2b84962c1cb86f7abe5
title: Migrate Task Data to Education Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_migrate_task_data_to_education_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_migrate_task_data_to_education_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 83477f8310de997a031a55ebb5afcd8e1d93e4d85d0f74c6973097cb55771f51
description: Use Data Loader and Developer Console to migrate data from the task object in your source org to your target (Education Cloud) org.
products:
  - Education
release: "264"
---
# Migrate Task Data to Education Cloud

Use Data Loader and Developer Console to migrate data from the task object in your source org to your target (Education Cloud) org.

1. Export task data from your source org.
    1. Log in to your source org
    2. From Setup, click **Developer Console**.
    3. Click **Debug**, and then click **Open Execute Anonymous Window**.
    4. Enter and run this code:
        
        ```
        WhatIdTypeExtractorBatch_Task batchJob = new WhatIdTypeExtractorBatch_Task();
        Database.executeBatch(batchJob);
        ```
    5. Use Data Loader to export data from the Shadow\_Task\_\_c object into a CSV (.csv) file.
2. Import task data into your target (Education Cloud) org.
    1. Log in to your target org
    2. Use Data Loader to import the data from the CSV file.
    3. From Setup, click **Developer Console**.
    4. Click **Debug**, and then click **Open Execute Anonymous Window**.
    5. Enter and run this code:
        
        ```
        NewWhatIdUpdateBatch_Task batchJob = new NewWhatIdUpdateBatch_Task();
        Database.executeBatch(batchJob,40);
        ```