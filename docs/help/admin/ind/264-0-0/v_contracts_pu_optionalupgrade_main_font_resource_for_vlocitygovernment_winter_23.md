---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3bafa8c9e9fc3258c23288d40f0359df27374a3ca5ac28aa126ddf16a8e38bba
title: "Optional: Upgrade Main Font Resource for Vlocity Government Winter '23 and Later Releases"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_pu_optionalupgrade_main_font_resource_for_vlocitygovernment_winter_23.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_pu_optionalupgrade_main_font_resource_for_vlocitygovernment_winter_23.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ff8eb750108fe9f4cc02e2931f500bd2ba447c4ae63906922ec454271f358337
description: Use the following procedure to upgrade the main font resource. When you create PDF files from documents, you must set up the fonts for the conversion.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Optional: Upgrade Main Font Resource for Vlocity Government Winter '23 and Later Releases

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