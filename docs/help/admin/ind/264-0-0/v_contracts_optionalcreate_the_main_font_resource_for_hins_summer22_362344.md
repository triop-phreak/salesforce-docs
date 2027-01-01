---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 35b7f9e54f01103c4ea3d731340de53eb4b6fc5c0ab0c2d4f4caddb6689ae0b9
title: "Optional: Create the Main Font Resource for HINS Summer '22"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_optionalcreate_the_main_font_resource_for_hins_summer22_362344.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_optionalcreate_the_main_font_resource_for_hins_summer22_362344.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4cd63345def73c4e46fa9393c2b19f5fc54254a95feb0be06150d9cebee7e501
description: Use the following procedure to upgrade the main font resource. When you create PDF files from documents, you must set up the fonts for the conversion.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Optional: Create the Main Font Resource for HINS Summer '22

Use the following procedure to upgrade the main font resource. When you create PDF files from documents, you must set up the fonts for the conversion.

1. From the Setup menu, choose **Developer Console**.
2. From the Debug menu, choose **Open Execute Anonymous Window**.
3. Paste the following statement into the Enter Apex Code dialog box:
    
    ```
    vlocity_ins.CmPostInstallClass.preparePdfFontLibrary(false, null);
    ```
4. Select the entire statement.
5. Click **Execute Highlighted**.
6. Close the Developer Console.