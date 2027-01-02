---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: be5f5592f324b5ad1902bc84031331637ede62472284a2fce88952e716c7f4d0
title: Export Data from Salesforce
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/dataloader/dataloader-help/guides/export-data.md
canonical_url: https://developer.salesforce.com/docs/platform/dataloader/guide/export-data.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 665ac5db4f3df41c88a2793757818727cc428c8fe5dc6cb699751ebf59edaed7
products:
  - MuleSoft
---
# Export Data from Salesforce

Export Salesforce data in Dataloader from MuleSoft by creating an Export task. Each task stores your connection, query, and options so you can save and run it immediately, schedule it, or reuse it as a template.

## Step 1. Create and Configure an Export Task

Start a new export task and select the Salesforce org and object to export from.

1. Click **New Task** then click **Export**.

   ![New Task menu with Export selected.](https://developer.salesforce.com/docs/media/export-data-new-task-export-menu.png '{"class": "image-framed image-sm"}')

2. In the **Connection** dropdown, select the Salesforce connection you want to use.

   Your login credentials apply to your default connection. To use a different Salesforce connection, click the **+** icon and create a new connection.

3. For **Object**, select the object you want to export data from, such as Account, Contact, or Lead. Click **Next**.

   ![Export task Connection and Object step with connection, object list, and Next.](https://developer.salesforce.com/docs/media/export-data-connection-object.png '{"class": "image-framed image-md"}')

**tip:** _Object list_: Use **Quick find** to search for an object by name. Use **Menu** to filter Standard or Custom objects or to show or hide object names.

## Step 2. Build Your Query

Use the four areas on the page to define what to export: fields (including related objects), filters, sort order, and the SOQL that Dataloader builds from those choices. You can review or edit that SOQL directly when you need a custom query.

- Left: [Select the fields](#select-your-fields) for the selected object and related objects.

- Filters section: Add filters so you export only rows that match your criteria.

- Below filters: Choose how to order the data.

- SOQL section: Review the SOQL built from your selections, or write and edit your own query in the SOQL query editor.

![Export query builder with fields, filters, order by, and generated SOQL for Contact.](https://developer.salesforce.com/docs/media/export-data-fields-step-overview.png '{"class": "image-framed image-lg"}')

You can build your query with the [query builder](#select-your-fields) (fields, filters, and order) or by writing your own query in the [SOQL query editor](#soql-query-editor).

### Select Your Fields

To select fields, click them in the list. To select all fields, use the **Select All** checkbox for the object.

![Fields panel for Contact with Contact ID, Account ID, Assistant's name, and Assistant Phone fields checked.](https://developer.salesforce.com/docs/media/export-data-fields-partial-selection.png '{"class": "image-framed image-md"}')

**tip:** **Field list:** Use **Quick find** to search fields. Use **Menu** to show selected or all fields and to show or hide field names.

![Fields panel with Quick find on Contact, Contact ID checked, and MasterRecord fields listed.](https://developer.salesforce.com/docs/media/export-data-fields-contact-id-filtered.png '{"class": "image-framed image-md"}')

### Add Filters to Your Query

To add filters to your query:

1. Select an object. By default you use the one you selected earlier; you can also choose a related object.

2. Select a field and select the operator.

3. Enter the filter value.

4. Click the **+** icon to add the filter.

To delete a filter, click the delete icon for that filter.

### Order Your Data

Choose a field to sort your data from the selected object or a related object.

1. Select the **Object** that contains the sort field.

2. Select the **field** to sort by.

3. Select the sort **order**: Asc (ascending) or Desc (descending).

### SOQL Query Editor

As you select fields, filters, and ordering options, Dataloader from MuleSoft turns your choices into SOQL. Open the SOQL Query section to see the code that Dataloader sends to Salesforce.

![SOQL Query box with Verify and Reset and a Contact query using WHERE and ORDER BY.](https://developer.salesforce.com/docs/media/export-data-soql-where-orderby.png '{"class": "image-framed image-md"}')

The SOQL Query section also enables you to write your own queries without the query builder. Click **Verify** to confirm the query before you run the task.

Set the order of columns in a CSV file by editing the order of selected fields in a SOQL query. The query below produces a table with the columns **FirstName**, **LastName**, **Email**, and **Phone** in that order.

![SOQL Query with Verified status.](https://developer.salesforce.com/docs/media/export-data-soql-verified-contact-fields.png '{"class": "image-framed image-md"}')

After you make changes in the SOQL Query editor you can no longer use the Query Builder. To return to selecting fields and filters from the dropdown menus, click **Reset**. Resetting the SOQL query discards custom edits to the SOQL statement and restores the options you selected earlier.

Find more about the SOQL query language in the [SOQL and SOSL reference](https://developer.salesforce.com/docs/atlas.en-us.soql_sosl.meta/soql_sosl/sforce_api_calls_soql_intro.htm).

## Step 3. Save and Run Your Task

Review the summary page, adjust the task name, API, and other options, then save the task or run it immediately.

1. On the summary page, review the overview of your task (task name, main object, operation, export row count).

2. Optional: Change the **task name**.

3. Specify the Bulk API or the Batch API and set the batch size if needed.

4. Optional: Open [advanced settings](#advanced-settings) in the task configuration.

5. Click **Save** to save and run later, or **Save and Run** to run immediately.

![Contact export Run step with summary, Bulk API, email results, Advanced, and Save and Run.](https://developer.salesforce.com/docs/media/export-data-run-summary.png '{"class": "image-framed image-lg"}')




### Schedule the Task

1. Set how often the task runs: Hourly, Daily, Weekly, or Monthly.

2. Set the time zone if needed.

3. After you create the task, open scheduling from this summary page (edit the task and return here) or from the **Schedule** button on the task list.

4. Use the **Scheduled tab** to find scheduled tasks.

### Bulk API

Salesforce Bulk API uses REST principles and is optimized for loading or deleting large data sets. Salesforce processes records asynchronously by running submitted batches in the background.

Bulk API has some restrictions. For example, related object exports are not supported.

Bulk API processes data in larger batches than Batch API, which lowers API usage per operation when you load large volumes. For more information, see [Introduction to Bulk API 2.0 and Bulk API](https://developer.salesforce.com/docs/atlas.en-us.api_asynch.meta/api_asynch/asynch_api_intro.htm).

### Batch API

When the Bulk API checkbox is cleared, Batch API is in use.

Salesforce Batch API uses SOAP principles and is optimized for real-time client applications that update small numbers of records at a time. Although the SOAP API can process large numbers of records, data sets with hundreds of thousands of records are less practical that way.

For large volumes, Bulk API is the best option. Batch API processes data in smaller batches than Bulk API, which increases API calls per operation when you process large volumes.

### Bulk API vs Batch API

| Feature                | Bulk API                          | Batch API                              |
| ---------------------- | --------------------------------- | -------------------------------------- |
| Protocol               | REST                              | SOAP                                   |
| Best for               | Large data sets (10,000+ records) | Smaller data sets (under 10,000 records) |
| Processing             | Asynchronous batches              | Real-time                              |
| API calls              | Lower (larger batches)            | Higher (smaller batches)               |
| Related object exports | Not supported                     | Supported                              |

### Email Notifications

You can configure your task to email you whenever it runs. You can add multiple recipients as well as multiple CCs to the sent email.

When using the free edition of Dataloader from MuleSoft, you are only allowed to have one task set up to send email notifications. [Dataloader.io Professional and Enterprise editions](https://dataloader.io/pricing) allow you to use email notifications on unlimited tasks.


## Advanced Settings

These options appear on the **Advanced settings** page.

- **Export Deleted Rows**: Available only with the Batch API. Includes rows from the Salesforce Recycling Bin in your export results.

- **Row Limit**: Limits how many rows the export returns. With the Batch API and large exports, you can set the limit below 10,000 records when needed.

- **Date Format**: Available when you select Batch API. Sets the date format for export results: American (MM/DD/YYYY) or European (DD/MM/YYYY).



- **Serial Mode**: Available only when you select Bulk API. Processes batches one at a time in Salesforce (which helps avoid database contention). This option can significantly increase processing time for a load.



- **Timeout**: Maximum time a task can keep running. When the task reaches the threshold, Dataloader cancels it automatically. The default timeout is 2 hours.



- **Stronger Security**: Dataloader from MuleSoft uses strong server-side encryption and provides access to resulting files only to their owners. You can remove data from Dataloader servers by deleting the task in the **task menu**.

  You also control where CSV data is stored. Click **Save Result Files Externally** under **Advanced settings** so Dataloader doesn’t store CSV files on its servers. This feature is available only when you use external storage such as Dropbox, Box, or (S)FTP to save result files.

  With this option selected, you cannot download resulting files from the main page.

![Advanced export settings for deleted rows, row limit, date format, serial mode, and timeout.](https://developer.salesforce.com/docs/media/export-data-advanced-settings.png '{"class": "image-framed image-md"}')

## Use Filter Operators

When creating a filter you have several options available based on the type of field you are using:

### Text Operators

- equals
- non equals
- starts with
- ends with
- contains
- does not contain.
- is empty
- is not empty.
- like
- not like

**note:** `like` and `not like` are useful if you want to use wildcards such as `%` or `_`.

### Date, Datetime, and Number Operators

- `=` equals to.
- `!=` non equals to.
- `>` greater than.
- `>=` equals or greater than.
- `<` smaller than.
- `<=` equals or smaller than.
- is empty
- is not empty.

### Checkbox (Boolean) Operators

- `=` equals to.
- `!=` non equals to.

### ID Operators

- `=` equals to.
- `!=` non equals to.
- is empty
- is not empty.

## Export to a Folder

By default, after an export task runs in Dataloader from MuleSoft, you get the file from the latest run in the task manager or from the task history, then download it through your browser.

Alternatively, send results straight to a folder when the task runs, for example on an FTP server or in cloud storage. For setup details, see [Connecting to Box](https://developer.salesforce.com/docs/platform/dataloader/guide/connect-box.md), [Connecting to Dropbox](https://developer.salesforce.com/docs/platform/dataloader/guide/connect-dropbox.md), [Connecting to FTP](https://developer.salesforce.com/docs/platform/dataloader/guide/connect-ftp.md), and [Connecting to SFTP](https://developer.salesforce.com/docs/platform/dataloader/guide/connect-sftp.md).

### Customize the Exported File Name

You can use a fixed file name so each run overwrites the previous file, or add a timestamp to keep every export as a separate file.

![Run step showing Dropbox destination folder New Contacts for exported CSV results.](https://developer.salesforce.com/docs/media/export-data-destination-folder-dropbox.png '{"class": "image-framed image-md"}')

## See Also

- [Importing Data into Salesforce](https://developer.salesforce.com/docs/platform/dataloader/guide/import-data.md)
- [Delete Data in Salesforce](https://developer.salesforce.com/docs/platform/dataloader/guide/delete-data.md)
- [Managing Tasks](https://developer.salesforce.com/docs/platform/dataloader/guide/manage-tasks.md)
- [Schedule Tasks](https://developer.salesforce.com/docs/platform/dataloader/guide/schedule-tasks.md)
- [Use Supported Date Formats](https://developer.salesforce.com/docs/platform/dataloader/guide/supported-date-formats.md)
- [_Salesforce Developers_: SOQL and SOSL reference](https://developer.salesforce.com/docs/atlas.en-us.soql_sosl.meta/soql_sosl/sforce_api_calls_soql_intro.htm)
