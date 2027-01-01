---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f62be43d8c2f80a028a11f053a41b63b4bb2166f996172209beee4e21841d851
title: Upload a CSV File to Create a Calculation Matrix (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_upload_a_csv_file_to_create_a_calculation_matrix.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_upload_a_csv_file_to_create_a_calculation_matrix.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 76cb31668945e8257ec088e19cda5591534bb40fe123cdc436fa58a07750d460
description: For the managed package runtime, you can upload a CSV file to create a new calculation matrix. You can also upload a CSV file to an existing calculation matrix, such as a new version of an existing matrix, to update and add to the headers and data.
products:
  - Omnistudio
release: "264"
---
# Upload a CSV File to Create a Calculation Matrix (Managed Package)

For the managed package runtime, you can upload a CSV file to create a new calculation matrix. You can also upload a CSV file to an existing calculation matrix, such as a new version of an existing matrix, to update and add to the headers and data.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

For details, see [Prepare a CSV File to Upload to a Calculation Matrix (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_prepare_a_csv_file_to_upload_to_a_calculation_matrix.htm&release=264.0.0&type=5 "For the managed package runtime, you must take specific steps to configure CSV files for uploading to populate a calculation matrix.").

To create a calculation matrix by uploading a CSV file:

1. On the **Vlocity Calculation Matrices** page, click **New**.
2. On the New Vlocity Calculation Matrices window, choose **Standard**.
3. Enter a **Calculation Matrix Name**.
    
    Choose a simple name for your calculation matrix. Vlocity adds the calculation matrix name to column header names and uses the combination in calculation procedures.
    
    Leave the rest of the fields on this window blank.
4. (Optional) If you plan to use a wildcard column, enter the following:
    
    - **Wildcard Column**: The name of the column that can have a wildcard entered as a user value.
    - **Wildcard Value**: The value a user can enter that's the wildcard.
    
    Be sure to add the Wildcard Value to its column in the CSV file.
5. Click **Save**.
6. To open the detail page, click the version that you just created.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_tip.png)
    
    Tip
    
    If you're importing a CSV file into an existing calculation matrix, make sure that column header names in the CSV file match exactly with the column header names in the calculation matrix. CSV column header names that don’t match any existing columns are added to the calculation matrix as new columns.
7. In the Table section, click **Upload CSV**.
8. When the Upload CSV window opens, click **Choose File**.
9. Select the file, click **Open**, then click **Upload**.
10. Set the **Header Type** of each column. The **Header Type** defines the column mapping.
    
    - **Input**: The column gets data for the calculation.
    - **Output**: The column returns data from the calculation.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)
    
    Note
    
    You must map _all_ the Header Types: set each Header Type to **Input** or **Output**.
11. Select a **Data Type** for each column from this list:
    
    - **Text**
    - **Number**
    - **Currency**
    - **Percent**
    - **Boolean**
    - **Number Range**
    - **Text Range**
    
    The **Data Type** defaults to **Text** for all newly-uploaded columns.
12. Click **Save Data**.
13. To see the data rows, click **Edit Data**.
14. Review your table in Vlocity to be sure that it's all correct. To learn how to edit headers and data, see Review and Edit a Calculation Matrix.
    
    To see columns that have errors, click **Show Errors Only**. (The button toggles to **Show All Rows** after you click it.)
15. Click **Save Data**.
16. If your organization has an approval process set up for calculation matrices, click **Submit for Approval**.
17. After the calculation matrix is approved, or if your organization doesn't approvals and you're ready to use this calculation matrix, enable the calculation matrix.
    
    Click the pencil icon to the right of the **Enabled** checkbox.
    
    Select **Enabled**.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_important.png)
    
    Important
    
    You can't disable an enabled calculation matrix, and you can't edit headers or data on an enabled calculation. Be sure before you click **Enabled**.