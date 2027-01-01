---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ddb7cf1cb373d16ca8951dd89eba85b674fc30243ed0a8f6879b9f2cf2a5e386
title: "Optional: Create Main Font Resource for Vlocity Government Winter '22"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_optionalcreate_main_font_resource_for_vlocitygovernment_winter22_364456.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_optionalcreate_main_font_resource_for_vlocitygovernment_winter22_364456.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aac5f5467226e2c056df5e437ee5c78c2d13f9a7713a5d8b281d0f2fd90c8c9c
description: Use the following procedure to upgrade the main font resource. When you create PDF files from documents, you must set up the fonts for the conversion.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Optional: Create Main Font Resource for Vlocity Government Winter '22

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