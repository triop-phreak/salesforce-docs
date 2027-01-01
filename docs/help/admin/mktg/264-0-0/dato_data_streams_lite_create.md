---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5a7255365ba4a3c8d49c8fdefd8c589e643935a8495bfd66a67c01781b99ff18
title: Create a Data Stream with LiteConnect in Marketing Cloud Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_streams_lite_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_lite_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 278624ebd0798691de833601d29341ac244358c938fa843ac4d448db3ac609e6
description: Create a LiteConnect data stream to upload a single data source as is without any manipulations. You can upload any flat file.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Create a Data Stream with LiteConnect in Marketing Cloud Intelligence

Create a LiteConnect data stream to upload a single data source as is without any manipulations. You can upload any flat file.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d21507e38">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21507e38 ">To create a LiteConnect data stream:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21507e38 ">Admin</td>

          </tr>
        </tbody>
      </table>

1. From the **Connect & Mix** tab, select **Data Streams**, and then **Data Streams List**.
2. Click **Add New**.
3. Click **LiteConnect**.
4. To upload a file, drag it to the center of the page. Here’s an example of an uploaded file.
    
    ![Uploaded file with LiteConnect](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/data/data_lite_upload.png)
5. If you need to transform the uploaded file, go to the **Advanced** tab and apply a file transformer. See [Apply File Transformers](https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_tc_transformers_apply.htm&release=264.0.0&type=5 "Use file transformers when you want to transform a file that has special characteristics like uncommon delimiters, multiple sheets, or specific file encoding. For example, if a file uses ~~ as the delimiter instead of a comma or a tab, use the file transformer to specify the custom delimiter so that you can map the file correctly.").
6. It’s recommended you verify that the data loaded correctly before creating the data stream.
    1. To edit the table name, double-click it. Keep the table name short and descriptive. The table name appears when viewing measurements and dimensions, and when creating widgets.
    2. Verify that the date is correct. There are two date columns.
    3. Verify that the dimensions and measurements are identified correctly. If a column isn’t identified correctly, click the cube icon to the right of the field and change the selection.
    4. To change a column name, click it and edit.
    5. To change a formula, click the dropdown next to the column name and select **Edit Formula**.
    6. To apply advanced settings to the LiteConnect data stream, at the bottom of the Data Stream page, click **Advanced**. For more information, see [Advanced Settings in Data Streams](https://help.salesforce.com/s/articleView?id=mktg.dato_data_adv_streams.htm&release=264.0.0&type=5 "Define advanced settings to your data stream to select load modes, load rules, or configure additional settings. The available settings vary based on the type of data stream that you’re creating.").
7. If you’re satisfied with the results, click **Save** and create the data stream. A new collection is created.
8. To view the new collection, click **Show Me** or go to the **Visualize** tab. All LiteConnect collections appear under **LiteConnect Previews**.

- **[Add Fields to a LiteConnect Data Stream in Marketing Cloud Intelligence](https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_lite_create_add.htm&release=264.0.0&type=5)**  
    You can add fields that don’t exist in the source data. Define the new fields by either applying code that is based on the existing columns or creating a new value.
- **[Date Values in LiteConnect Data Streams](https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_lite_create_dates.htm&release=264.0.0&type=5)**  
    A LiteConnect data stream has two date columns. The date changes according to the source data.