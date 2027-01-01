---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 064d594a6b0f8c5c8cb3b150e21570af94370922cf5b9a410d989657d0359fbf
title: Upgrade Custom Settings to Contract Types for HINS Spring '22
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_upgrade_custom_settings_to_contract_types_for_hins_spring22_362899.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_upgrade_custom_settings_to_contract_types_for_hins_spring22_362899.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9c25d8f5bd9f85c86b3abc655a3d3758316a37364761182a642aebfa30e23f33
description: Use this statement in the developer console to upgrade contract type settings.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Upgrade Custom Settings to Contract Types for HINS Spring '22

Use this statement in the developer console to upgrade contract type settings.

1. From the Setup menu, choose **Developer Console**.
2. From the Debug menu, choose **Open Execute Anonymous Window**.
3. Paste the following statement into the Enter Apex Code dialog box:
    
    ```
    vlocity_ins.CmPostInstallClass.upgradeCustomSettingsToContractTypes();
    ```
4. Select the statement.
5. Click **Execute Highlighted**.
6. Close the Developer Console.