---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9b50d9fbaee4bbdc90b6d6df70c2ea22e743f755348b7af358b8cb3bfbf14c89
title: Create Main Font Resource for PDF Files for CME Winter '23 and Later Releases
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_pu_create_main_font_resource_for_pdf_files_for_cme_winter_23.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_pu_create_main_font_resource_for_pdf_files_for_cme_winter_23.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 90e0dc76a666e696a7b175f76b222e1839780c5731840f01b12ccb11dd2f4320
description: Use the following procedure to upgrade the main font resource. When you create PDF files from documents, you must set up the fonts for the conversion.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Create Main Font Resource for PDF Files for CME Winter '23 and Later Releases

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