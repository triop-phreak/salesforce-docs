---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ee9d22629e5e6693641d2fb6930383da97814e84901cdc5de4a33cece2221231
title: Manage Marketing Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_data_objects_manage.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_data_objects_manage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c5589fa7b991d638a349cc5e687fe9e642e82628093c64732d2ef8d2a920d9ea
description: You can create a marketing object by importing data from a CSV file. You can also delete a marketing object that you don’t need.
products:
  - Marketing
release: "264"
---
# Manage Marketing Objects

You can create a marketing object by importing data from a CSV file. You can also delete a marketing object that you don’t need.

[View supported editions](https://help.salesforce.com/s/articleView?id=mktg.mktg_editions.htm&release=264.0.0&type=5 "Marketing Cloud Next is available in Growth and Advanced editions, and requires Salesforce Enterprise or Unlimited editions. Some features are limited by edition or purchased add-on. All functionality is available in Lightning Experience only.").

## Create a Marketing Object by Importing a File

Upload a CSV file to create a marketing object and load data into it in one step. The resulting marketing object contains only the columns specified in the CSV file that you provide. Marketing Cloud Next infers the data type for each column based on the data in the input file.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d59747e74">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d59747e74 ">To create a marketing object:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d59747e74 ">Manage Marketing Objects</td>

            </tr>
          </tbody>
        </table>

1. On the Data Management tab, from the Marketing Data panel, select **Marketing Objects**.
2. Click **New**.
3. On the Create a Marketing Object window, select **From File**.
4. Click **Upload Files**, and then select the file to import.
5. Click **Next**.
6. Enter a name, an API name, and optionally a description for the object.
7. Review the field names from the imported file. To change the field name, API name, or data type for a field, click the pencil icon (![A pencil, which indicates that you can edit an item or property.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/mktg_all/images/mktg_content_edit_pencil_icon.png)), and then enter the correct value.
8. If a field is a primary key, select **Primary Key**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/images/icon_note.png)
    
    Note Select more than one primary key field to create a composite primary key that identifies a unique row.
9. Click **Next**.
10. Save your changes.

## Refresh the Data in a Marketing Object

Perform a full refresh of the data in a marketing object by uploading a CSV file. When you perform a full refresh, Marketing Cloud Next deletes the data in the marketing object and replaces it with the data in the CSV file.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d59747e218">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d59747e218 ">To refresh the data in a marketing object:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d59747e218 ">
                <ul>
                  <li>Manage Marketing Objects</li>

                  <li>Modify All Marketing Object Records</li>

                </ul>
              </td>

            </tr>
          </tbody>
        </table>

1. On the Data Management tab, from the Marketing Data panel, select **Marketing Objects**.
2. From the list of marketing objects, select the object to refresh.
3. On the Data Explorer tab, click **Upload from file**.
4. Select **Full Refresh**.
5. Select the file that contains the updated data.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/images/icon_note.png)
    
    Note The file that you select must have the same columns as the marketing object.
6. Click **Upload**.

## Add and Modify Fields to a Marketing Object

Add new fields to an existing marketing object to expand your data structure. You can add fields at any time, whether your object is empty or already contains data. You can also modify most field properties without affecting existing data in your marketing object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d59747e331">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d59747e331 ">To edit a marketing object:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d59747e331 ">Manage Marketing Objects</td>

            </tr>
          </tbody>
        </table>

1. On the Data Management tab, from the Marketing Data panel, select **Marketing Objects**.
2. From the list of marketing objects, select the object to add fields to.
3. Click **Edit**.
4. Click **Add Field**.
5. Enter the Field Name, API Name, Data Type, and Primary Key. Configure field properties based on the data type.
6. To modify an existing field, click the pencil icon next to it and update the field properties.
    
    Field API name, Data type, and Primary key designation can’t be changed after you create a field. If you need to change these properties, delete the field and create a new one. Deleting a field permanently removes all data in that field.
7. Save your changes.
    
    After you save your changes, the process typically completes in a few seconds. While the update processes you can't make additional changes to the object's schema. The object remains available for data operations like queries and record creation. If a field shows a "Read Only" indicator, a schema change is currently in progress for that field or the object. Wait for the current change to complete before making additional modifications.

## Insert Records to a Marketing Object

Add individual records to a marketing object when you need to manually enter a small number of records. For larger data loads, use CSV import instead.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d59747e438">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d59747e438 ">To edit a marketing object:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d59747e438 ">Manage Marketing Objects</td>

            </tr>
          </tbody>
        </table>

1. On the Data Management tab, from the Marketing Data panel, select **Marketing Objects**.
2. From the list of marketing objects, select the object to insert records into.
3. In the Data Explorer tab, click **Add Records**Enter appropriate values for the required fields.
4. Save your changes.

## Delete Records in a Marketing Object

Delete individual rows in a marketing object to remove unused, unwanted, or duplicate data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d59747e517">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d59747e517 ">To delete a record in a marketing object:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d59747e517 ">
                <ul>
                  <li>Manage Marketing Objects</li>

                  <li>Modify All Marketing Object Records</li>

                </ul>
              </td>

            </tr>
          </tbody>
        </table>

1. On the Data Management tab, from the Marketing Data panel, select **Marketing Objects**.
2. From the list of marketing objects, select the object that contains the data to delete.
3. On the Data Explorer tab, select the records to delete.
4. Click **Delete Records**.

## Delete a Marketing Object

If you no longer need a marketing object, delete it. Deleting a marketing object frees up the storage space that the object consumes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d59747e605">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d59747e605 ">To delete a marketing object:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d59747e605 ">Manage Marketing Objects</td>

            </tr>
          </tbody>
        </table>

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/images/icon_warning.png)

Warning Deleting a marketing object also deletes all the data that it contains. You can’t restore a deleted marketing object.

Before you delete a marketing object, remove references to it from all of your marketing content, campaigns, briefs, and flows. If any other object refers to the data in the marketing object, you can’t delete the marketing object.

1. On the Data Management tab, from the Marketing Data panel, select **Marketing Objects**.
2. From the list of marketing objects, select the object to delete.
3. Click **Delete**.
4. Confirm that you want to delete the object.