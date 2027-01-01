---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fc755533ec63fbd70c7d67639d5b4bbbb1c856823500d9b3f8f4b09568779d0b
title: Create the Main Font Resource for HINS Summer '22
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_create_the_main_font_resource_for_hins_summer22_357689.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_create_the_main_font_resource_for_hins_summer22_357689.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 78fa319edc95375192019263edc306801e53446446d80c8aa36400be2f68e1c3
description: When you create PDF files from documents, you must set up the fonts for the conversion.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Create the Main Font Resource for HINS Summer '22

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