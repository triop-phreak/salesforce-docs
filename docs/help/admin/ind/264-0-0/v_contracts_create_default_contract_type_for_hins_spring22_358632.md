---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1d10c6cb3bfd01484d629882c33dd623341e4653924d3abb9d497d55ea984afd
title: Create Default Contract Type for HINS Spring '22
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_create_default_contract_type_for_hins_spring22_358632.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_create_default_contract_type_for_hins_spring22_358632.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 83d59eef188b946c106184b201507cdd97599337e352c730480d9c8394fabbc9
description: Use the following statement in the developer console to create a default contract type.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Create Default Contract Type for HINS Spring '22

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