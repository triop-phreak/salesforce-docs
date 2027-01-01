---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6e52ff31dc8ec992f3f22900b603a6dd2651cd8fb769c74d092eab63de26c3cf
title: Create the Main Font Resource for HINS Spring '22
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_create_the_main_font_resource_for_hins_spring22_359066.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_create_the_main_font_resource_for_hins_spring22_359066.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dccdb8427a02bd11d33cf8a534fafcd7c88c5482e75beba0c8d8247a3a2194d2
description: When you create PDF files from documents, you must set up the fonts for the conversion.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Create the Main Font Resource for HINS Spring '22

When you create PDF files from documents, you must set up the fonts for the conversion.

1. From the Setup menu, choose **Developer Console**.
2. From the Debug menu, choose **Open Execute Anonymous Window**.
3. Paste the following statement into the Enter Apex Code dialog box:
    
    ```
    vlocity_ins.CmPostInstallClass.preparePdfFontLibrary(false, null);
    ```
    
    vlocity\_ins is a namespace. Use the namespace for your org.
4. Select the entire statement.
5. Click **Execute Highlighted**.
6. Close the Developer Console.