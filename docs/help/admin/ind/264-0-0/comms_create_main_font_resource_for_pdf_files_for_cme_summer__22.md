---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ba8eb4b1d3cce0ad0ee51b12de8e4c5d388260e8b76183ecbcab203f2000af41
title: Create Main Font Resource for PDF Files for CME Summer '22
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_create_main_font_resource_for_pdf_files_for_cme_summer__22.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_create_main_font_resource_for_pdf_files_for_cme_summer__22.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 84d0c20df6760d64750357ab6adb27b00c6c14d2055e3fe36242d8143dd4b1ae
description: Use the following procedure to upgrade the main font resource. When you create PDF files from documents, you must set up the fonts for the conversion.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Create Main Font Resource for PDF Files for CME Summer '22

Use the following procedure to upgrade the main font resource. When you create PDF files from documents, you must set up the fonts for the conversion.

1. Click the quick access menu (Setup gear icon), and click **Developer Console**.
2. From the Debug menu, choose **Open Execute Anonymous Window**.
3. Paste the following statement into the Enter Apex Code dialog box:
    
    ```
    vlocity_cmt.CmPostInstallClass.preparePdfFontLibrary(false, null);
    ```
    
    vlocity\_cmt is a namespace. Use the namespace for your org.
4. Select the entire statement.
5. Click **Execute Highlighted**.
6. Close the Developer Console.