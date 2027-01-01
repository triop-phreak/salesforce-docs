---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0cc16bab3c6f58562f27f7c04a2748ede4b33c377868f06ebc06776b8103e48f
title: Create Default Contract Type for HINS Summer '22
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_create_default_contract_type_for_hins_summer22_357255.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_create_default_contract_type_for_hins_summer22_357255.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bd368d1da08163603e4d73c021c9a7f249080bc26c9fc2a6ead28c22e0f2b393
description: Use the following statement in the developer console to create a default contract type.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Create Default Contract Type for HINS Summer '22

Use the following statement in the developer console to create a default contract type.

1. From the Setup menu, choose **Developer Console**.
2. From the Debug menu, choose **Open Execute Anonymous Window**.
3. Paste the following statement in the Enter Apex Code dialog box.
    
    If you see the error: "No Configuration Found: Document Template Migration," click **Ignore This Error**.
    
    ```
    vlocity_ins.CmPostInstallClass.createDefaultContractType();
    ```
    
    vlocity\_ins is a namespace. Use the namespace for your org.
4. Select the entire statement.
5. Click **Execute Highlighted**.
6. Close Developer Console.