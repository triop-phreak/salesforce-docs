---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 25da2f95e40b4fd935977bcc8e4ab0dcf26a87d1e91511fd120fbb2bc14eef30
title: Why doesn’t Data Loader import special characters?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/faq_import_dataloader_specialchars.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.faq_import_dataloader_specialchars.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7df014d163f142a85c9e88d9f9261be1b52958cacb8b7e41a53eea2f1825dea8
description: If Data Loader fails to import special characters such as ö, ñ, or é, your source data file isn’t properly encoded.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Why doesn’t Data Loader import special characters?

If Data Loader fails to import special characters such as ö, ñ, or é, your source data file isn’t properly encoded.

To ensure that the file is properly encoded:

1. Modify your source data file in .xls format.
2. In Microsoft® Excel®, save a copy of your file as a Unicode Text file.
3. Open the Unicode Text file you saved with a text editor.
4. To change these file settings, click **File** | **Save As**:
    - File name extension—.csv
    - Save as type—**All Files**
    - Encoding—**UTF-8**
5. Click **Save**, and close the file.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)
    
    Note Don’t open the file after you have saved the settings or you can revert the encoding changes.
6. Import the data using Data Loader as you normally do, and select the newly created .csv file.