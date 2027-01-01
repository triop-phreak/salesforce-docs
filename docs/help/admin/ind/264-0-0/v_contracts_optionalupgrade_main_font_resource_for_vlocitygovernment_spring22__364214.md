---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a328a8afab061b11f61052cc94e34cc0233081cf259a748970670f96d561e1af
title: "Optional: Upgrade Main Font Resource for Vlocity Government Spring '22"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_optionalupgrade_main_font_resource_for_vlocitygovernment_spring22__364214.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_optionalupgrade_main_font_resource_for_vlocitygovernment_spring22__364214.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aa5fa5a8c27c615065443592dd31e24199210e0896a3eb72cadef58a68ba8f78
description: Use the following procedure to upgrade the main font resource. When you create PDF files from documents, you must set up the fonts for the conversion.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Optional: Upgrade Main Font Resource for Vlocity Government Spring '22

Use the following procedure to upgrade the main font resource. When you create PDF files from documents, you must set up the fonts for the conversion.

1. From the Setup menu, choose **Developer Console**.
2. From the Debug menu, choose **Open Execute Anonymous Window**.
3. Paste the following statement into the Enter Apex Code dialog box:
    
    ```
    vlocity_ps.CmPostInstallClass.preparePdfFontLibrary(false, null);
    ```
4. Select the entire statement.
5. Click **Execute Highlighted**.
6. Close the Developer Console.