---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dd5a7a65cc0cbc76ac27890025507d7a6c6e7c19df7f6ae7419906deffb9cc67
title: Workflow for Creating a Row Versioned Calculation Matrix (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_workflow_for_creating_a_row_versioned_calculation_matrix.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_workflow_for_creating_a_row_versioned_calculation_matrix.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 42cf370646c4d12bb4565a68ff9050c9a608d347386992fdc4c0b943ef1249f3
description: For the managed package runtime, creating the first version of a row-versioned calculation matrix follows most of the same steps as creating a standard calculation matrix. Then, as you need to make changes to these matrices, you can upload new individual rows. This creates new versions of the replaced rows with new start dates and end dates.
products:
  - Omnistudio
release: "264"
---
# Workflow for Creating a Row Versioned Calculation Matrix (Managed Package)

For the managed package runtime, creating the first version of a row-versioned calculation matrix follows most of the same steps as creating a standard calculation matrix. Then, as you need to make changes to these matrices, you can upload new individual rows. This creates new versions of the replaced rows with new start dates and end dates.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

Be sure that your CSV file is set up to support row-level versioning. To learn how, see [Prepare a CSV File to Upload to a Calculation Matrix (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_prepare_a_csv_file_to_upload_to_a_calculation_matrix.htm&release=264.0.0&type=5 "For the managed package runtime, you must take specific steps to configure CSV files for uploading to populate a calculation matrix.").

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_important.png)

Important

You can't add row-level versioning to an existing matrix that lacks it, because overlapping effective dates cause errors.

To create and manage a row-versioned calculation matrix:

1. [Create a Row Versioned Calculation Matrix (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_row_versioned_calculation_matrix.htm&release=264.0.0&type=5 "For the managed package runtime, the first step is to create the row-versioned matrix and choose how to add data.").
2. [Upload New Versioned Rows (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_upload_new_versioned_rows.htm&release=264.0.0&type=5 "For the managed package runtime, you must create a new version of a row-versioned calculation matrix before you upload new data from a .csv file.").
3. [Delete Versioned Rows (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_delete_versioned_rows.htm&release=264.0.0&type=5 "For the managed package runtime, you can delete individual rows from a row-versioned calculation matrix.").
4. [Delete an Entire Matrix Version (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_delete_an_entire_matrix_version.htm&release=264.0.0&type=5 "For the managed package runtime, you can delete all the data from a specific version of a row-versioned calculation matrix.").

- **[Create a Row Versioned Calculation Matrix (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_row_versioned_calculation_matrix.htm&release=264.0.0&type=5)**  
    For the managed package runtime, the first step is to create the row-versioned matrix and choose how to add data.
- **[Upload New Versioned Rows (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_upload_new_versioned_rows.htm&release=264.0.0&type=5)**  
    For the managed package runtime, you must create a new version of a row-versioned calculation matrix before you upload new data from a .csv file.
- **[Delete Versioned Rows (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_delete_versioned_rows.htm&release=264.0.0&type=5)**  
    For the managed package runtime, you can delete individual rows from a row-versioned calculation matrix.
- **[Delete an Entire Matrix Version (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_delete_an_entire_matrix_version.htm&release=264.0.0&type=5)**  
    For the managed package runtime, you can delete all the data from a specific version of a row-versioned calculation matrix.