---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1fdd52482ada8f8140d056e38b85a36eae197ba803ef85bf90c35e0e65c5b9a7
title: "Optional: Create the Main Font Resource for HINS Spring '22"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_optionalcreate_the_main_font_resource_for_hins_spring22_362964.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_optionalcreate_the_main_font_resource_for_hins_spring22_362964.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1be749ecf9e508219246f478eadbe2a93ef5b296e39efc69e776bb8dfa0121a3
description: Use the following procedure to upgrade the main font resource. When you create PDF files from documents, you must set up the fonts for the conversion.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Optional: Create the Main Font Resource for HINS Spring '22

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