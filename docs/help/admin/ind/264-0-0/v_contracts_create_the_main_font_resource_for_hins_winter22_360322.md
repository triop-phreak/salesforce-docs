---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9f75fd8e1487f80ffa8479a146e03fd1adda0a7eaed0b54edcf74c9740c64c73
title: Create the Main Font Resource for HINS Winter '22
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_create_the_main_font_resource_for_hins_winter22_360322.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_create_the_main_font_resource_for_hins_winter22_360322.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 85e84e0f992af5a74eba74e092cac67d6ddd14bbe540ae847d3d24fa9179a959
description: When you create PDF files from documents, you must set up the fonts for the conversion.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Create the Main Font Resource for HINS Winter '22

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