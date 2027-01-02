---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 926560170f2fb4805da947ba9e8fd0790efbe3cbbb695a385850072ab809d30e
title: Connecting to FTP
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/dataloader/dataloader-help/guides/connect-ftp.md
canonical_url: https://developer.salesforce.com/docs/platform/dataloader/guide/connect-ftp.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fb744af9910849f9c8563a8ab669365d2429e607af70142b2d1390968000f9b1
products:
  - MuleSoft
---
# Connecting to FTP

Use an FTP server as a source or destination for CSV files in Dataloader from MuleSoft for import and export tasks. FTP connections in Dataloader are unencrypted. For encrypted transfer, use [Connect to SFTP](https://developer.salesforce.com/docs/platform/dataloader/guide/connect-sftp.md) when your plan supports it.

## Before You Connect

- FTPS: Dataloader from MuleSoft doesn’t support FTP over TLS (Transport Layer Security) / SSL (Secure Sockets Layer). For a secure file transfer connection, use [Connect to SFTP](https://developer.salesforce.com/docs/platform/dataloader/guide/connect-sftp.md) instead.
- Passive mode: Dataloader supports only passive mode and requires permission for the LIST command.
- Firewalls: If your FTP directory is behind a firewall, open your ports to [Dataloader from MuleSoft’s IP addresses](https://dataloader.zendesk.com/hc/en-us/articles/6293223308179).

## Import Files from FTP

Use your FTP server as a CSV source and select the **FTP** tab on the source file chooser.

During an import, follow [Importing Data into Salesforce](https://developer.salesforce.com/docs/platform/dataloader/guide/import-data.md) until you upload your CSV file. From the source file chooser, connect to FTP and select your file:

1. If this is your first FTP connection, click the plus icon in the source file chooser to add an FTP account.

   ![Source file chooser with FTP tab and add server connection control.](https://developer.salesforce.com/docs/media/connect-ftp-step-1.png '{"class": "image-framed image-lg"}')

2. Enter your FTP account credentials on the form then click **Save**.

3. Select files from your FTP server in the chooser instead of uploading from local storage.

   ![FTP directory listing after connection for selecting a CSV file.](https://developer.salesforce.com/docs/media/connect-ftp-step-3.png '{"class": "image-framed image-md"}')

4. Continue with [map the fields](https://developer.salesforce.com/docs/platform/dataloader/guide/import-data.md#step-3-map-the-fields) to complete your import task.

## Export Data to FTP

With Dataloader from MuleSoft, export data as CSV files to an FTP server. In the last step of the export wizard, add a destination folder there.

When you [export data from Salesforce](https://developer.salesforce.com/docs/platform/dataloader/guide/export-data.md), follow the connection and query steps then, on the **Run** step, add an FTP destination:

1. Click **Add Destination folder**.

2. Select the checkbox labeled **Send a copy of the results to this location**.

3. Select the **FTP** tab.

4. Select your FTP connection and folder.

5. Click **Save and Run** to run your task (or **Save** to run it later).

![Export Run step with the FTP tab selected for an external results folder.](https://developer.salesforce.com/docs/media/connect-ftp-step-4.png '{"class": "image-framed image-lg"}')

## See Also

- [Importing Data into Salesforce](https://developer.salesforce.com/docs/platform/dataloader/guide/import-data.md)
- [Export Data from Salesforce](https://developer.salesforce.com/docs/platform/dataloader/guide/export-data.md)
- [Manage Cloud Storage Connections](https://developer.salesforce.com/docs/platform/dataloader/guide/manage-connections.md)
- [Connecting to Box](https://developer.salesforce.com/docs/platform/dataloader/guide/connect-box.md)
- [Connecting to Dropbox](https://developer.salesforce.com/docs/platform/dataloader/guide/connect-dropbox.md)
- [Connecting to SFTP](https://developer.salesforce.com/docs/platform/dataloader/guide/connect-sftp.md)
