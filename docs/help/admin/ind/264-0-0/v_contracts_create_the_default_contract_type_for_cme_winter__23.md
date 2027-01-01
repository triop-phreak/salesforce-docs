---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 42efcdabe4b14a84df3df710bd2a321755902919b34e942eaec2c0dea922bfa5
title: Create the Default Contract Type for CME Winter '23 and Later Releases
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_create_the_default_contract_type_for_cme_winter__23.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_create_the_default_contract_type_for_cme_winter__23.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: afeac3232ce69cf31bff5356a44bff8b08c64e46d67521e113e00190067341ab
description: Use the following statement in the developer console to create a default contract type.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Create the Default Contract Type for CME Winter '23 and Later Releases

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