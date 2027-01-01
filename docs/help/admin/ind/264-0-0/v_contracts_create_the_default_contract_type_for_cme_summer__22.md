---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cf4ef1479f0e76d607341bd7027b05db63ebb0c3af81c3cd0d698af753438a45
title: Create the Default Contract Type for CME Summer '22
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_create_the_default_contract_type_for_cme_summer__22.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_create_the_default_contract_type_for_cme_summer__22.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7aad6507649809c03a70af770de8c84f4d5973e1be088c6e9446279f4a1f118f
description: Use the following statement in the developer console to create a default contract type.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Create the Default Contract Type for CME Summer '22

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