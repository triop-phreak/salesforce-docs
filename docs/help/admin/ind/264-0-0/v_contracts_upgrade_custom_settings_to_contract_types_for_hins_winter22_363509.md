---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d1325abd47e8acb91e88b77d9338d9128eb73d7f1fd3a82c7ed9c835225bd9e
title: Upgrade Custom Settings to Contract Types for HINS Winter '22
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_upgrade_custom_settings_to_contract_types_for_hins_winter22_363509.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_upgrade_custom_settings_to_contract_types_for_hins_winter22_363509.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d958f9ba12d069968949b24312485d555fd30d4b8dcbde0ab0a98d7fdd2d0868
description: Use this statement in the developer console to upgrade contract type settings.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Upgrade Custom Settings to Contract Types for HINS Winter '22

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