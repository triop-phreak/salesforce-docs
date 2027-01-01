---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b54655493913c8ee706fbcb6a41ce75e6ff5a4552c3d51dbf7b59f1f2a88f2d5
title: Stage CSV Data in Datasets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sdp_prepare_upload_csv.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sdp_prepare_upload_csv.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5d979bc115ac24d693f1f84ff07de671e8663a73e66b0b708cd99311fcdbdd3d
description: Because CSV files can’t be used as sources in a recipe, you can upload the CSV file and write it to a dataset. And then you can use the dataset as a source for the recipe. When you upload the file, it’s temporarily stored for processing only. After the dataset is created, the file is purged. If you want to use the file again later, keep a copy.
products:
  - Cross Cloud
release: "264"
---
# Stage CSV Data in Datasets

Because CSV files can’t be used as sources in a recipe, you can upload the CSV file and write it to a dataset. And then you can use the dataset as a source for the recipe. When you upload the file, it’s temporarily stored for processing only. After the dataset is created, the file is purged. If you want to use the file again later, keep a copy.

When you upload the file, Data Pipelines infers the metadata about each column in the CSV file. Metadata describes the structure of the data in the file, like the data type, precision, and scale. If you upload a CSV from the user interface, Data Pipelines automatically generates the metadata, which you can preview and change.

Before uploading a CSV file:

- Review the format requirements, like date formats, in the [CRM Analytics External Data Format Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_ext_data_format.meta/bi_dev_guide_ext_data_format).
- Ensure that the column names in the external data file don’t conflict with the generated date column names. For example, if you load a CSV with column Create\_Date, Data Pipelines generates the Create\_Date\_Year column in the dataset. If the CSV also has a column named Create\_Date\_Year, the Data Pipelines throws an error because the names conflict. For more information about auto-generated date columns in datasets, see [Handle Date Values (CRM Analytics help)](https://help.salesforce.com/articleView?id=analytics.bi_integrate_date_generation.htm&type=5&language=en_US).

1. To open Data Manager, select **Data Manager** from the app picker.
    
    ![Data Manager is an app listed in the app picker.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/sdp_app_picker_data_manager.png)
2. To open the Data tab, click **Data**.
    
    ![The Data Tab shows three subtabs: Datasets, Connected, and Live.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/sdp_data_manager_data_tab_datasets_subtab.png)
3. Click **New Dataset**.
4. Click **Upload Files**, select the file, and then click **Open**.
    
    ![The New Dataset page allows you to upload a CSV file.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/sdp_csv_upload_file.png)
5. Check that Data Pipelines correctly identified your file’s properties.
    
    Usually, Data Pipelines correctly identifies your file properties. If it doesn’t, your data can load incorrectly and you see unexpected results when you preview the data on the next screen. For example, if we chose the wrong field delimiter, your columns could be off.
6. To edit the file properties, click **Edit** or upload a new metadata file.
    
    The metadata file contains the file properties as well.
    
    ![The Set File Properties page allows you to change the metadata for the CSV file and upload a new metadata JSON.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/sdp_csv_set_file_properties.png)
7. Click **Next**.
8. In the Dataset Label field, enter a name for the dataset.
    
    By default, Data Pipelines uses the file name as the dataset name. The name can’t exceed 80 characters.
9. Select the app where the dataset is created.
    
    By default, Data Pipelines selects your My Private App. To change an app, click the cross on it, and select a different one.
10. Click **Next**.
    
    The Edit Column Attributes screen appears. Here, you can preview the data and change the attributes for each column.
    
    ![The Edit Attributes Column previews sample rows of data and allows you to change column attributes.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/sdp_csv_edit_column_attributes.png)
11. To change a column’s attributes, click the column in the list on the left.
    
    Column attributes appear in the right panel. The column type determines the column attributes that you see.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/images/icon_important.png)
    
    Important
    
    Data Pipelines detects the format for date fields based on a sample of values. If the sample contains values with unsupported formats or a mixture of formats, Data Pipelines sets the field type to Text. If you change the date format that Data Pipelines detects, rows with a different format fail.
    
    Consider this example data.
    
       
    | Row | SIC Code | SIC Description | Last Updated |
    | --- | --- | --- | --- |
    | 1 | 1110 | Barley growing | 1/10/17 |
    | 2 | 1120 | Rice growing | 11/14/17 |
    | 3 | 1130 | Vegetable growing | 1/1/17 |
    
    Data Pipelines detects the date format for the Last Updated field as M/d/yy. This format displays months and days below 10 without leading zeros, and it displays years as 2 digits, as in 1/1/17. If you change the format to MM/dd/yy, rows 1 and 3 fail because Data Pipelines expects the month and day parts of the date values to have 2 digits.
12. When you finish reviewing or editing column attributes, click **Next**.
    
    Data Pipelines uploads the data, prepares and creates the dataset, and shows progress as it happens.
    
    ![The screen shows the status of the CSV upload.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/sdp_csv_upload_status.png)