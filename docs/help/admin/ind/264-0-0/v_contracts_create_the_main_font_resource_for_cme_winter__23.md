---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 75a5cab6a057bfd1049093d9b099b6f1d7ae4f76b4284c7fa3332074271404f9
title: Create the Main Font Resource for CME Winter '23 and Later Releases
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_create_the_main_font_resource_for_cme_winter__23.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_create_the_main_font_resource_for_cme_winter__23.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6e076d96a34daa3c06f94282ac7db8c2885c258e4e8ae05a4ffbf2509fdaa47c
description: When you create PDF files from documents, you must set up the fonts for the conversion.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Create the Main Font Resource for CME Winter '23 and Later Releases

When you create PDF files from documents, you must set up the fonts for the conversion.

1. Click the quick access menu (Setup gear icon), and click **Developer Console**.
2. From the Debug menu, choose **Open Execute Anonymous Window**.
3. Paste the following statement into the Enter Apex Code dialog box:
    
    ```
    vlocity_cmt.CmPostInstallClass.preparePdfFontLibrary(false, null);
    ```
    
    vlocity\_cmt is a namespace, you must add the namespace of your org.
4. Select the entire statement.
5. Click **Execute Highlighted**.
6. Close the Developer Console.