---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d9f1eca41466ad431ce8c3138d5033cdebb557482a9ef998178bf8025118b286
title: Upload New Versioned Rows (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_upload_new_versioned_rows.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_upload_new_versioned_rows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3346d20f55d901443fada0ed4c09d3f629ff4a2e66ae3822dcfd2d3ebafaa92c
description: For the managed package runtime, you must create a new version of a row-versioned calculation matrix before you upload new data from a .csv file.
products:
  - Omnistudio
release: "264"
---
# Upload New Versioned Rows (Managed Package)

For the managed package runtime, you must create a new version of a row-versioned calculation matrix before you upload new data from a .csv file.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. Make sure the CSV is in good shape. Most importantly, make sure all the column headers in the .csv file are identical to the headers in the existing calculation matrix.
    
    See [Prepare a CSV File to Upload to a Calculation Matrix (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_prepare_a_csv_file_to_upload_to_a_calculation_matrix.htm&release=264.0.0&type=5 "For the managed package runtime, you must take specific steps to configure CSV files for uploading to populate a calculation matrix.").
2. On the calculation matrix you're updating, click the **Related** tab.
3. Under Vlocity Calculation Matrix Versions, click **New**.
4. Enter the following information:
    
    - **Name**: Enter a name for this version of this calculation matrix.
        
        ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_tip.png)
        
        Tip
        
        Choose a name that makes it easy to understand the contents of this version of the calculation matrix. For example, CalcMatrix\_ChangedRows12-24 or CalcMatrix\_ChangedRowsForWesternStates2020.
    - **Version Number**: Enter a unique version number for this calculation matrix version. This version number does not relate to the row versions, but Vlocity needs it as a unique identifier for each matrix version uploaded.
    - **Enabled**: Select this checkbox to enable this version of the calculation matrix.
    - **Start Date / Time**: Enter the start date for the new and updated rows.
        
        ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_important.png)
        
        Important
        
        The **Date** field is mandatory for row-versioned calculation matrices.
    - **End Date / Time**: Enter the end date for the new and updated rows.
        
        ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_tip.png)
        
        Tip
        
        If you need to update rows with an end date that's not today, don't delete the rows. Instead, create a .csv file that includes only the rows you want to set an **End Date** for.
    - **Priority**: Enter a unique priority number that calculation procedures can use to prioritize which in which order to search calculation matrices.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)
    
    Note
    
    Don't enter anything into the End Date / Time fields unless you're updating rows specifically to give them an end date. In row-versioned calculation matrices, Vlocity sets end dates behind the scenes. If you enter specific end dates, you may get unpredictable results.
5. Click **Save**.
6. Click the name of the matrix version you just created.
7. Click **Upload CSV**.
8. Choose your new CSV file, then click **Upload**.
9. Review the matrix.
10. Click **Save Data**.