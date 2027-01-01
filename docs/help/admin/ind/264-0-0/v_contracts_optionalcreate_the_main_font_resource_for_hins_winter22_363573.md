---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8ab5653c7d1b0764ec1e29c0f36bcfad86da1b88a84f56e4a8e5eb3add184066
title: "Optional: Create the Main Font Resource for HINS Winter '22"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_optionalcreate_the_main_font_resource_for_hins_winter22_363573.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_optionalcreate_the_main_font_resource_for_hins_winter22_363573.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 985fac7bd11887c2331b20cc1bd8848236bd9eb1cdc3352bf2e32fe38990ab65
description: Use the following procedure to upgrade the main font resource. When you create PDF files from documents, you must set up the fonts for the conversion.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Optional: Create the Main Font Resource for HINS Winter '22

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