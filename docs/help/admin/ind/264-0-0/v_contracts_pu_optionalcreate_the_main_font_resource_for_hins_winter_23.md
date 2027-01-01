---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c64d8c07aa23aae7f1d833af37b248b28b2456d4e98dc9c4f136d3c9f02747de
title: "Optional: Create the Main Font Resource for HINS Winter '23 and Later Releases"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_pu_optionalcreate_the_main_font_resource_for_hins_winter_23.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_pu_optionalcreate_the_main_font_resource_for_hins_winter_23.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 003b0b2ed017004032f5b172340951e753d6d6b4c7a5f89827fa4de084ff71f0
description: Use the following procedure to upgrade the main font resource. When you create PDF files from documents, you must set up the fonts for the conversion.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Optional: Create the Main Font Resource for HINS Winter '23 and Later Releases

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