---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2cb6714e0150a40394cd534f1633478028c088cb048d3e153075c6defa26d9dd
title: Create the Default Contract Type for HINS Winter '22
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_create_the_default_contract_type_for_hins_winter22_359891.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_create_the_default_contract_type_for_hins_winter22_359891.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 77c712dd9b5cee16e71f6aa1fa08628df4fea72974c953544bacdc610c152658
description: Use this statement in the developer console to create a default contract type.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Create the Default Contract Type for HINS Winter '22

Use this statement in the developer console to create a default contract type.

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