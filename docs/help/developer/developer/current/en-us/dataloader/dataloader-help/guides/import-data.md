---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 34d7b8411bcea75cd867a161f4eab4fced9278e2605a60feead1fefd05ed888e
title: Importing Data into Salesforce
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/dataloader/dataloader-help/guides/import-data.md
canonical_url: https://developer.salesforce.com/docs/platform/dataloader/guide/import-data.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 41ec41e8da2f125a71450fbef9a3604d8925d255c5b9a07556bc4a95bd477be5
products:
  - MuleSoft
---
# Importing Data into Salesforce

Import Salesforce data in Dataloader from MuleSoft by creating an Import task with a CSV file. Each task stores your connection, object, field mappings, and options so you can save and run it immediately, schedule it, or reuse it as a template.

## Step 1. Create and Configure an Import Task

Start a new import task and define the required steps so Dataloader knows which Salesforce org, operation, and object to use.

1. Click **New Task** then click **Import**.

   ![New Task menu with Import selected.](https://developer.salesforce.com/docs/media/import-data-new-task-menu.png '{"class": "image-framed image-md"}')

2. In the **Connection** dropdown, select the Salesforce connection you want to use.

   Your login credentials apply to your default connection. To use a different Salesforce connection, click the **+** icon and create a connection.

3. For the **Operation** type, click [Insert](#insert-data), [Upsert](#upsert-data), or [Update](#update-data).

4. For **Object**, select the object to import data into. For example, Account, Contact, or Lead.

   ![Connection field and object list for a new import task.](https://developer.salesforce.com/docs/media/import-data-object-selection.png '{"class": "image-framed image-md"}')

**tip:** Use **Quick find** to search through your objects and **Menu** to filter Standard or Custom objects and show or hide object names.

## Step 2. Upload the File

Upload the CSV file from your computer or cloud storage. In the next step, Dataloader maps columns to Salesforce fields.

1. Use a file from your computer or from a cloud repository.

2. To upload the CSV file, click **Upload CSV**, or drag the file into the upload area.

   For more information, see [Connecting to Box](https://developer.salesforce.com/docs/platform/dataloader/guide/connect-box.md), [Connecting to Dropbox](https://developer.salesforce.com/docs/platform/dataloader/guide/connect-dropbox.md), [Connecting to FTP](https://developer.salesforce.com/docs/platform/dataloader/guide/connect-ftp.md), and [Connecting to SFTP](https://developer.salesforce.com/docs/platform/dataloader/guide/connect-sftp.md).

   ![Upload CSV step with local and cloud storage tabs.](https://developer.salesforce.com/docs/media/import-data-upload-csv.png '{"class": "image-framed image-md"}')

## Step 3. Map the Fields

Match each column in your file to a Salesforce field. Dataloader maps matching headers automatically. Operation-specific rules (Insert, Update, or Upsert) apply depending on what you selected in Step 1.

1. Map each CSV column to a Salesforce field. Dataloader maps matching headers from the input file automatically.

2. To remove a mapping, click the delete icon for the mapped Salesforce field.

**Navigate through your mapping**

- Use **Quick find** to search your source fields and locate a column in your file.
- Use the quick filters to show all, mapped, or unmapped Salesforce fields and spot missing attributes.

**Navigate through your fields**

When you work with Salesforce fields, use **Quick find** to search and the _quick filter_ tabs for Required, Unmapped, IDs, and Custom fields.

![Field-mapping table matching CSV columns to Salesforce fields.](https://developer.salesforce.com/docs/media/import-field-mapping.png '{"class": "image-framed image-lg"}')

### Map a Source Field to Multiple Destinations

1. Click the **Copy** icon for the source field to reuse.

2. Map each copy to a destination field.

   For example, one copy for a lookup and one for **First Name**.

3. To remove a copy, click the delete icon for that mapping.

   For example use **First Name** twice: for a lookup and for the contact **First Name** field.

   ![Field mapping with Copy button for a source field ready to duplicate.](https://developer.salesforce.com/docs/media/import-data-field-mapping-copy.png '{"class": "image-framed image-lg"}')

   **tip:** **Keyboard shortcuts on the mapping page:** Press up/down to highlight a field mapping to edit. Press Enter to open the mapping editor.

   **While editing a field:**

   - Tab: Cycles through Field search, All, Mapped, Unmapped, field list, Cancel, Previous, and Next.
   - Up/Down: Moves up or down in the field list.
   - Right/Left: Switches between all IDs and unmapped.
   - Enter: Selects the field to map.
   - Esc: Closes the field search dialog without selecting a field.

### Insert Data

When you perform an insert, map every required Salesforce field for the object. Continue when the page allows you to proceed.

![Required fields list showing unmapped mandatory Salesforce fields for insert.](https://developer.salesforce.com/docs/media/import-required-fields.png '{"class": "image-framed image-sm"}')

### Update Data

When you run an update, map a column to the **Object ID** for each row you update. For example, when you import Contacts, map the **Contact ID** field.

Run an export operation to retrieve the IDs from Salesforce. Add the exported IDs to your source file, and upload the file again. Alternatively, use [Import Lookups](https://developer.salesforce.com/docs/platform/dataloader/guide/import-lookups.md) to retrieve IDs from another field, for example **Last Name** or an external ID.

### Upsert Data

An upsert updates the record if it exists; otherwise Dataloader inserts it.

1. Map a column to an ID field to use as the upsert key.

2. Use either a Salesforce ID or an external ID as that key.

An external ID is a unique identifier from another system (for example, ERP Account Number on accounts).

### Look Up Referenced Objects

Use the **lookup** function when you need a related object ID that you don’t have in the file. For example, when you import Contacts with an account name but no account ID, configure the lookup to resolve the ID. For full steps, see [Import Lookups](https://developer.salesforce.com/docs/platform/dataloader/guide/import-lookups.md).

![Lookup dialog mapping a CSV column to Account ID with Lookup via enabled.](https://developer.salesforce.com/docs/media/import-lookup-function.png '{"class": "image-framed image-sm"}')

## Step 4. Save and Run Your Task

Review the summary page, adjust the task name, API, and other options, then save the task or run it immediately.

1. On the summary page, review the overview of your task.

2. Optional: Change the **task name**.

3. Specify the Bulk API or the Batch API and set the batch size if needed.

4. Optional: Open [Advanced Settings](#advanced-settings) in the task configuration.

5. Click **Save** to save and run later, or **Save and Run** to run immediately.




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


This figure shows the scheduling options for an import task.

![Run step with schedule frequency, time zone, and email notification options.](https://developer.salesforce.com/docs/media/import-data-scheduling.png '{"class": "image-framed image-md"}')

## Advanced Settings

These options appear on the **Advanced settings** page.

- **Date Format**: Available for both Bulk and Batch APIs. Sets the import date format: American (MM/DD/YYYY) or European (DD/MM/YYYY).

- **Serial Mode**: Bulk API only. Processes batches one at a time in Salesforce (which helps avoid database contention). This option can significantly increase processing time for a load.



- **Timeout**: The maximum time a task can keep running. When the task reaches the threshold, Dataloader cancels it automatically. The default timeout is 2 hours.

- **Insert Null Values**: If you check this box and update an existing record, empty values in the new data overwrite previous values. If you clear this option, Dataloader ignores empty values in the update and keeps the existing field values.



- **Stronger Security**: Dataloader from MuleSoft uses strong server-side encryption and provides access to resulting files only to their owners. You can remove data from Dataloader servers by deleting the task in the **task menu**.

  You also control where CSV data is stored. Click **Save Result Files Externally** under **Advanced settings** so Dataloader doesn’t store CSV files on its servers. This feature works only when you use external storage such as Dropbox, Box, or (S)FTP to save result files.

  With this option selected, you can’t download the resulting files from the main page.

![Advanced settings for date format, serial mode, timeout, and stronger security.](https://developer.salesforce.com/docs/media/import-data-advanced-settings.png '{"class": "image-framed image-md"}')

## See Also

- [Use Import Lookups](https://developer.salesforce.com/docs/platform/dataloader/guide/import-lookups.md)
- [Best Practices for Data Import](https://developer.salesforce.com/docs/platform/dataloader/guide/data-import-best-practices.md)
- [Use Supported Date Formats](https://developer.salesforce.com/docs/platform/dataloader/guide/supported-date-formats.md)
- [Managing Tasks](https://developer.salesforce.com/docs/platform/dataloader/guide/manage-tasks.md)
- [_Salesforce Developers_: Introduction to Bulk API 2.0 and Bulk API](https://developer.salesforce.com/docs/atlas.en-us.api_asynch.meta/api_asynch/asynch_api_intro.htm)
