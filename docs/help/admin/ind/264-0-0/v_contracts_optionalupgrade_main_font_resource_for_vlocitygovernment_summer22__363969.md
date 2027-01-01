---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d8f25dfe551f5dfb6bb78d95b169979cb43c41a0f4f5de4f70e1a32960872a75
title: "Optional: Upgrade Main Font Resource for Vlocity Government Summer '22"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_optionalupgrade_main_font_resource_for_vlocitygovernment_summer22__363969.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_optionalupgrade_main_font_resource_for_vlocitygovernment_summer22__363969.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: af9a04ad7b1f08ee3095d4cabe5a202f36729b87f76745fc1854a86ee9b8c149
description: Use the following procedure to upgrade the main font resource. When you create PDF files from documents, you must set up the fonts for the conversion.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Optional: Upgrade Main Font Resource for Vlocity Government Summer '22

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