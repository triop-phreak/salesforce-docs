---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e3e3ac4aa0fb9b550411140cb4f8e5e2f2e3704b6d10e187c505af353e5d403b
title: Upload a CSV File to Create a Dataset
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_dataset_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_dataset_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4a276e81ff54a94e7a0eb176c5645a635ebab8836d506c5f3f8cc35f23e08ad5
description: You can upload external data in a .csv format through the user interface. When you upload a .csv file, CRM Analytics infers the metadata about each column in the .csv file. Metadata describes the structure of the data in the file, like the data type, precision, and scale. If you upload a .csv from the user interface, CRM Analytics automatically generates the metadata, which you can preview and change.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Upload a CSV File to Create a Dataset

You can upload external data in a .csv format through the user interface. When you upload a .csv file, CRM Analytics infers the metadata about each column in the .csv file. Metadata describes the structure of the data in the file, like the data type, precision, and scale. If you upload a .csv from the user interface, CRM Analytics automatically generates the metadata, which you can preview and change.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with CRM Analytics, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Also available in <strong>Developer</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d189244e70">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d189244e70 ">To upload external data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d189244e70 ">Upload External Data to CRM Analytics</td>

          </tr>
        </tbody>
      </table>

Before uploading a .csv file:

- Review the format requirements, like date formats, in the [CRM Analytics External Data Format Developer Guide](https://developer.salesforce.com/docs/analytics/bi-dev-guide-ext-data/guide/).
- Ensure that the column names in the external data file don’t conflict with the generated date column names. For example, if you load a CSV with column Create\_Date, CRM Analytics generates the Create\_Date\_Year column in the dataset. If the CSV also has a column named Create\_Date\_Year, CRM Analytics throws an error because the names conflict.

When you upload the file, CRM Analytics temporarily stores it for processing only. After the dataset is created, CRM Analytics purges the file. If you want to use the file again later, keep a copy.

1. On the CRM Analytics Studio home tab or an app page, click **Create** | **Dataset**, and select **CSV File**.
2. Click **Select a file or drag it here**, then select the file and click **Open**.
3. Click **Next**.
4. In the Dataset Name field, enter a name for the dataset.
    
    By default, CRM Analytics uses the file name as the dataset name. The name can’t exceed 80 characters.
5. Select the app where the dataset will be created.
    
    By default, CRM Analytics selects your My Private App. To change an app, click the cross on it and select a different one.
6. In the File Properties Detected box, check that CRM Analytics has correctly identified the properties of your file.
    
    Usually, CRM Analytics correctly identifies your file properties. If it doesn’t, your data may not load correctly and you will see unexpected results when you preview the data on the next screen. To edit the file properties, click ![Action button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/analytics/images/bi_integrate_replication_actions_button.png) and select **Edit**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)
    
    Note CRM Analytics also generates a metadata file for your data. This file contains properties such as field labels, field types, and settings. You can view and change these schema properties when you preview the data on the next screen. However, if you want to download the file first, or replace it with your own file, click ![Action button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/analytics/images/bi_integrate_replication_actions_button.png) in the Data Schema File field.
7. Click **Next**.
    
    The Edit Field Attributes screen appears. Here, you can preview the data, and view or edit the attributes for each field.
    
    ![Edit Field Attributes screen](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_integrate_preview_csv.png)
8. To view or change a field’s attributes, either click the field in the list on the left, or click the field’s column.
    
    Field attributes appear in a panel on the right. The field attributes that you see are determined by the field type.
    
    CRM Analytics detects the format for date fields based on a sample of values. If the sample contains values with unsupported formats or a mixture of formats, CRM Analytics sets the field type to Text. If you change the date format that CRM Analytics detects, rows with a different format will fail.
    
    Consider this example data.
    
       
    | Row | SIC Code | SIC Description | Last Updated |
    | --- | --- | --- | --- |
    | 1 | 1110 | Barley growing | 1/10/17 |
    | 2 | 1120 | Rice growing | 11/14/17 |
    | 3 | 1130 | Alliaceous vegetable growing | 1/1/17 |
    
    Consider this example data.CRM Analytics detects the date format for the Last Updated field as M/d/yy. This format displays months and days below 10 without leading zeros, and years as 2 digits, as in 1/1/17. If you change the format to MM/dd/yy, rows 1 and 3 will fail because CRM Analytics expects the month and day parts of the date values to have 2 digits.
9. When you finish reviewing or editing field attributes, click **Upload File**.
    
    CRM Analytics uploads the data, prepares and creates the dataset, and shows you progress as it happens.
    
    ![Two screenshots of the progress dialog](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_integrate_csv_pogress.png)
10. Choose one of these options while CRM Analytics creates the dataset.
    1. To cancel the process and stop dataset creation, click **Cancel** on the progress dialog.
        
        This option is available only when the data is uploading.
    2. To close the progress dialog and leave the process running in the background, click **Close**.
    3. To close the progress dialog but continue monitoring progress on the Monitor tab of Data Manager, click the **Continue in the background and check progress in the data monitor** link.
    4. Do nothing. When the dataset is created, you’re taken to the dataset’s edit page, where you can explore the data in a lens, prepare it in a recipe, or create a story in Einstein Discovery.
        
        ![Screenshot of dataset edit page with Create Recipe and Explore options highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_integrate_csv_edit_page.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note You can also use the External Data API to programmatically upload .csv files. Use the API to take advantage of more features, like performing incremental extracts and performing append, delete, and upsert operations.

#### See Also

- [Handle Date Values](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_date_generation.htm&release=264.0.0&type=5 "When CRM Analytics loads dates into a dataset, it breaks up each date into multiple columns, such as day, week, month, quarter, and year, based on the calendar year. For example, if you extract dates from a CreateDate column, CRM Analytics generates columns such as CreateDate_Day and CreateDate_Week. If your fiscal year differs from the calendar year, you can enable CRM Analytics to generate fiscal date columns as well.")