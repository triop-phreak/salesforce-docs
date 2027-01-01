---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f3ebf54af9831fc7b3f217949744b287f88503430851b3d128fbb1189cb430e9
title: Set Up an Enhanced FTP or Safehouse File Location
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_overview_create_file_transfer_location.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_overview_create_file_transfer_location.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3487c9d21600cd35f4c8ed586fd1e6ae028ed2858f952e2f5717a15e515b688e
description: Transfer files to and from Marketing Cloud Engagement using a file location with Enhanced FTP. Available locations are the import directory, export directory, a subfolder, or the Safehouse. Files stored in Enhanced FTP and the Safehouse are available for 21 days and then deleted.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Set Up an Enhanced FTP or Safehouse File Location

Transfer files to and from Marketing Cloud Engagement using a file location with Enhanced FTP. Available locations are the import directory, export directory, a subfolder, or the Safehouse. Files stored in Enhanced FTP and the Safehouse are available for 21 days and then deleted.

Choose the Safehouse when you need additional security. Files are encrypted and decrypted without exposing them to the FTP directories. Only authenticated users can access the Safehouse, which resides on highly redundant, highly available central storage servers.

To complete this task, you must have administrative permissions to view and manage file locations.

1. Hover over your name and click **Setup**.
2. In the Data Management section, click **File Locations**.
3. Click **Create**.
4. Complete the information in the Properties section.
    
    **Name**—Enter a unique, recognizable name.
    
    **External Key**—Enter a unique key that identifies the file location when using the API.
    
    **Description**—Enter descriptive, recognizable details that help further identify the file location.
5. Select the location type.
    
    **Marketing Cloud Enhanced FTP Site Import Directory**: Standard directory for file imports.
    
    **Marketing Cloud Enhanced FTP Site Export Directory**: Standard directory for file exports.
    
    **Safehouse**: A secure location for encrypting and decrypting files.
    
    **Relative location under Marketing Cloud FTP Site**: A subfolder of the Enhanced FTP Site.
6. For relative location types only, specify the subfolder that you want to target. For example, folderPath\\folderPath. Don't use a leading backslash ("").
7. Save the file location.

#### See Also

- [Perform a File Transfer to a Safehouse Location](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_perform_file_transfer_to_safehouse_location.htm&release=264.0.0&type=5 "When you import an encrypted file with your Marketing Cloud Engagement safehouse location set as the default location, follow these steps to perform an encrypted file transfer")
- [How to Use the File Transfer Activity in Automation Studio](https://help.salesforce.com/s/articleView?id=mktg.mc_as_using_the_file_transfer_activity.htm&language=en_US)