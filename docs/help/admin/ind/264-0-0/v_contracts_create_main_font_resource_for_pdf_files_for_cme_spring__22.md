---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cd78b676c6b90685c15e408361ba8a1be25d55411b70120d4a11333e490d844b
title: Create Main Font Resource for PDF Files for CME Spring '22
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_create_main_font_resource_for_pdf_files_for_cme_spring__22.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_create_main_font_resource_for_pdf_files_for_cme_spring__22.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4037241b841402a8eb8c41dd37f31977c14c8c0654539292bdd6faf26a86fb49
description: Use the following procedure to upgrade the main font resource. When you create PDF files from documents, you must set up the fonts for the conversion.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Create Main Font Resource for PDF Files for CME Spring '22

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