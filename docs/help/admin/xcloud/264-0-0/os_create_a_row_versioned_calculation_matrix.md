---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bd10e7e47ef2c6a0e78abedaf4378862bc71b72f0f348ebe2298617d5656437c
title: Create a Row Versioned Calculation Matrix (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_create_a_row_versioned_calculation_matrix.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_row_versioned_calculation_matrix.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e10389d79682f903aa7110959a9e9d51a4c7899e40ccb84677398d08e33f79c7
description: For the managed package runtime, the first step is to create the row-versioned matrix and choose how to add data.
products:
  - Omnistudio
release: "264"
---
# Create a Row Versioned Calculation Matrix (Managed Package)

For the managed package runtime, the first step is to create the row-versioned matrix and choose how to add data.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. On the **Vlocity Calculation Matrices** page, click **New**.
2. On the New Vlocity Calculation Matrices window, choose **Row-Versioned**.
3. Enter a **Calculation Matrix Name**.
4. (Optional) If you plan to use a wildcard column (available in Winter '20 and later releases), enter the following:
    
    - **Wildcard Column**: The name of the column that can have a wildcard entered as a user value.
    - **Wildcard Value**: The value a user can enter that's the wildcard.
    
    Be sure to add the Wildcard Value to its column in the CSV file.
5. Click **Save**.
6. Click the name of the Matrix Version you just created.
7. Still on the matrix version page, choose one of these options:
    
    - If you're uploading data from a .csv file, click **Upload CVS**. See [Upload a CSV File to Create a Calculation Matrix (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_upload_a_csv_file_to_create_a_calculation_matrix.htm&release=264.0.0&type=5 "For the managed package runtime, you can upload a CSV file to create a new calculation matrix. You can also upload a CSV file to an existing calculation matrix, such as a new version of an existing matrix, to update and add to the headers and data.").
    - If you're creating this matrix by hand, click **Add Headers**.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_important.png)
    
    Important
    
    Once you've enabled your calculation matrix version, the headers are locked. You won't be able to change them again.