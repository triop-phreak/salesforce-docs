---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9df9ede244c105ae28bb11e8f84a20d43e100df7ca9d3741883347f5c55f8e85
title: Create the Default Contract Type for CME Winter '22
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_create_the_default_contract_type_for_cme_winter__22.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_create_the_default_contract_type_for_cme_winter__22.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 76dc4e8ff7888cea1274f3d923bfe174892d24625061f1a434f10cc1fdc4e439
description: Use this statement in the developer console to create a default contract type.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Create the Default Contract Type for CME Winter '22

Use this statement in the developer console to create a default contract type.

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