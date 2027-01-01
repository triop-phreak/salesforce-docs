---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 80ff5b8de92335249a595f280e48b6db57d0471b410138aae1de5450344ea20e
title: Create Default Contract Type for HINS Winter '23 and Later Releases
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_pi_create_default_contract_type_for_hins_winter_23.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_pi_create_default_contract_type_for_hins_winter_23.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6fd8799c2104d4da00f5ba74a7e1f11c759b4d3b60e5477a88069b665c86277e
description: Use the following statement in the developer console to create a default contract type.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Create Default Contract Type for HINS Winter '23 and Later Releases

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