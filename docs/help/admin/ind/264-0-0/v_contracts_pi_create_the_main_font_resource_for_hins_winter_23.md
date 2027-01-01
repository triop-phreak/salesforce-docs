---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 18a83c171ad739855d57ab2e7df4a876eb21ae20d579858d2bec562fe173fa7e
title: Create the Main Font Resource for HINS Winter '23 and Later Releases
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_pi_create_the_main_font_resource_for_hins_winter_23.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_pi_create_the_main_font_resource_for_hins_winter_23.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e60a6b5b0d16ead77ff87951048570046e65edafa7483187314ed1faba866c2b
description: When you create PDF files from documents, you must set up the fonts for the conversion.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Create the Main Font Resource for HINS Winter '23 and Later Releases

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