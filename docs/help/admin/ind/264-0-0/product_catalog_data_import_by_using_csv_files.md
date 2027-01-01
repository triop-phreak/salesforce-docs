---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0fdba9a41b96357d307e500c315aa7352ffc3910ee53f244baccd8fd31648e8f
title: Data Import Through CSV Files in Product Catalog Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_data_import_by_using_csv_files.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_data_import_by_using_csv_files.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 32278c7d83eaeb1258c755ede20b6f46ecfb76725ce4f7291a788d2cca3e828c
description: Catalog admins and product designers can create records by importing CSV files into Product Catalog Management.
products:
  - Revenue Cloud
release: "264"
---
# Data Import Through CSV Files in Product Catalog Management

Catalog admins and product designers can create records by importing CSV files into Product Catalog Management.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

**Summary of Steps**

1. Clone the predefined Data Processing Engine templates that map column headers in CSV files to the object fields.
2. Allow the import of custom fields, customize the Data Processing Engine definitions. Catalog admins and product designers can download the predefined CSV templates, add columns for custom fields, and add data to the CSV template.
3. After the CSV file is ready, import the file to Product Catalog Management by using the definitions.

## Set Up Data Processing Engine Definitions for Product Catalog Management

Product Catalog Management provides data processing engine definition templates that map columns in the CSV file templates to various Product Catalog Management objects. Use the templates to create data processing engine definitions. Import data to custom fields by customizing the data processing engine definitions to map the custom fields to the object fields.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d234731e111">User Permissions
                Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d234731e111 ">To manage Data Processing Engine definitions:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d234731e111 ">
                <ul>
                  <li>Customize Application</li>

                  <li>Modify All Data</li>

                  <li>Advanced CSV Data Import permission set</li>

                </ul>
              </td>

            </tr>
          </tbody>
        </table>

Before you begin:

- Make sure that your org supports CSV import feature from Product Catalog Management.
- [Turn on Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&type=5&language=en_US).
- To import data to custom fields, create custom fields on the objects. See [Create Custom Fields](https://help.salesforce.com/s/articleView?id=platform.adding_fields.htm&type=5&language=en_US).
- To set up data cloud in sandbox, see [Data Cloud in a Sandbox](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_sandbox.htm&type=5&language=en_US)

To set up Data Processing Engine definitions, follow these instructions:

1. From Setup, in the Quick Find box, enter Data Processing Engine and select it.
2. Click the data process engine definition template that you want to use.
3. From the Save dropdown, select **Save as**.
4. Select **Standard** as the process type.
5. Save your changes.
6. To import custom fields:
    1. In the Data Source node, add the column headers for custom fields as source fields.
        
        See [Use a CSV File as a Data Source](https://help.salesforce.com/s/articleView?id=ind.dpe_use_a_csv_file_as_a_data_source.htm&type=5&language=en_US).
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
        
        Note The column header name can’t exceed 35 characters.
    2. In each Writeback Object node, map the column headers from the CSV file to the custom fields of the object.
        
        See [Writeback Objects](https://help.salesforce.com/s/articleView?id=ind.dpe_writeback.htm&type=5&language=en_US).
7. Save your changes.
8. Activate the Data Processing Engine definition.

## Use CSV Files to Import Data in Product Catalog Management

Catalog admins and product designers can easily create records by importing data to Product Catalog Management by using CSV files and data processing engine definitions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d234731e293">User Permissions
                Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d234731e293 ">To download CSV templates:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d234731e293 ">Advanced CSV Data Import permission set</td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d234731e293 ">To upload CSV files:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d234731e293 ">Advanced CSV Data Import permission set</td>

            </tr>
          </tbody>
        </table>

1. From the Product Catalog Management app’s home page, click **Download CSV Templates**, and then download the necessary template.
2. To import data into custom fields, add the field names used in the data source element of the data processing engine definition as the column headers.
3. Add data to the CSV template.
4. From the Product Catalog Management app’s home page, click **Import Data**.
    
    The CSV File Import page appears. If you encounter an error on clicking Import Data, then the CSV File Import tab is likely hidden. Contact your Salesforce Admin to adjust the tab's visibility settings. See [Make the CSV File Import Option Visible in Existing Orgs](https://help.salesforce.com/s/articleView?id=ind.change_default_settings_csv_file.htm&type=5&language=en_US)
5. From the Import dropdown, select **Import using DPE Template**.
6. Upload the CSV file, select the corresponding data processing engine definition, and then click **Start Import**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
    
    Note  A Data Processing Engine definition processes data from each row. If a CSV file contains multiple objects with varying record counts, empty cells are sent to the Writeback Object node, and result in errors.
    
     If a CSV file has 30 product qualification records and 20 product disqualification records, then empty values are sent to the Product Disqualification Writeback Object node 10 times, and 10 errors are written to the failure log.
    
    The import process begins. After the import process is complete, a log is generated and appears on the CSV File Import page.