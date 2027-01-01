---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4033cb6f735fa48e16b637732d0bfea130959c7156069e2e859c3bf2fc68cb9f
title: Connecting to Box
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/dataloader/dataloader-help/guides/connect-box.md
canonical_url: https://developer.salesforce.com/docs/platform/dataloader/guide/connect-box.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 21c04fe49683b0eabcbee1ff5bcd6227ab5d53f7a58d4e2db9ceaa73aa86fc95
products:
  - MuleSoft
---
# Connecting to Box

Use [Box](https://www.box.com/) as a source or destination for CSV files in Dataloader from MuleSoft for import and export tasks. Link your Box account from the wizard and reuse that connection whenever you need files from Box or want results sent to a Box folder.

## Import Files from Box

Use your Box account as a CSV source. Select the **Box** tab on the source file chooser to pull files from Box during the upload step of an import instead of uploading from your computer.

During an import, follow [Importing Data into Salesforce](https://developer.salesforce.com/docs/platform/dataloader/guide/import-data.md) until you upload your CSV file. From the source file chooser, connect to Box and select your file:

1. In the source file chooser, click the plus icon to add your Box account.

   ![Source file chooser with Box tab and add storage account control.](https://developer.salesforce.com/docs/media/connect-box-step-1.png '{"class": "image-framed image-md"}')

2. Enter your Box credentials.

3. Click **Allow**.

4. When connected, select files from Box instead of uploading from local storage.

   ![Box folder and file list after connection for selecting a CSV file.](https://developer.salesforce.com/docs/media/connect-box-step-4.png '{"class": "image-framed image-md"}')

5. Continue with [map the fields](https://developer.salesforce.com/docs/platform/dataloader/guide/import-data.md#step-3-map-the-fields) to complete your import task.

## Export Data to Box

With Dataloader from MuleSoft, export data as CSV files to Box. You can send result files to a folder in your Box account. In the last step of the export wizard, add that destination folder.

When you [export data from Salesforce](https://developer.salesforce.com/docs/platform/dataloader/guide/export-data.md), follow the connection and query steps then, on the **Run** step, add a Box destination:

1. Click **Add Destination folder**.

2. Select the checkbox labeled **Send a copy of the results to this location**.

3. Select the **Box** tab.

4. Select your Box connection and folder.

5. Click **Save and Run** to run your task (or **Save** to run it later).

![Export Run step with Box tab selected for an external results folder.](https://developer.salesforce.com/docs/media/connect-box-step-5.png '{"class": "image-framed image-md"}')

## See Also

- [Importing Data into Salesforce](https://developer.salesforce.com/docs/platform/dataloader/guide/import-data.md)
- [Export Data from Salesforce](https://developer.salesforce.com/docs/platform/dataloader/guide/export-data.md)
- [Manage Cloud Storage Connections](https://developer.salesforce.com/docs/platform/dataloader/guide/manage-connections.md)
- [Connecting to Dropbox](https://developer.salesforce.com/docs/platform/dataloader/guide/connect-dropbox.md)
- [Connecting to FTP](https://developer.salesforce.com/docs/platform/dataloader/guide/connect-ftp.md)
- [Connecting to SFTP](https://developer.salesforce.com/docs/platform/dataloader/guide/connect-sftp.md)
