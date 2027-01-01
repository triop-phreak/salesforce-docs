---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6f3fab41fa7be3cfed4a0b422222dd8c676333afcf009ff0a94c5124255d01f3
title: Create the Default Contract Type for CME Spring '22
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_create_the_default_contract_type_for_cme_spring__22.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_create_the_default_contract_type_for_cme_spring__22.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cb237d5fe57e2055a2778587f1f64d65b956bc3289bf7f7f191594f38a9b71f8
description: Use the following statement in the developer console to create a default contract type.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Create the Default Contract Type for CME Spring '22

Use the following statement in the developer console to create a default contract type.

1. Click the quick access menu (Setup gear icon), and click **Developer Console**.
2. From the Debug menu, choose **Open Execute Anonymous Window**.
3. Paste the following statement into the **Enter Apex Code** dialog box:
    
    ```
    vlocity_cmt.CmPostInstallClass.createDefaultContractType();
    ```
    
    vlocity\_cmt is a namespace, you must add the namespace of your org.
4. Select the entire statement.
5. Click **Execute Highlighted**.
6. Close the Developer Console.