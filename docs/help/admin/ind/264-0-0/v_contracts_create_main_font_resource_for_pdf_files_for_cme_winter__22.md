---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c32932dd7b6f426585ad88c12dcf8094d111915be73848feb521a0c22f35e5f8
title: Create Main Font Resource for PDF Files for CME Winter '22
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_create_main_font_resource_for_pdf_files_for_cme_winter__22.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_create_main_font_resource_for_pdf_files_for_cme_winter__22.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 17de55b2187a177527e2e1e58cc98dbaa3e37126c721bcc4c3547883ac80b4ad
description: Use the following procedure to upgrade the main font resource. When you create PDF files from documents, you must set up the fonts for the conversion.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Create Main Font Resource for PDF Files for CME Winter '22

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