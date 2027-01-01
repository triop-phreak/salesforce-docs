---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 329fd277db8f2ab18a159101290426aa4d1bb38c90c9bcb03ab211c8f30d1770
title: Upgrade Custom Settings to Contract Types for HINS Winter '23 and Later Releases
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_pu_upgrade_custom_settings_to_contract_types_for_hins_winter_23.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_pu_upgrade_custom_settings_to_contract_types_for_hins_winter_23.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c6786eb3aa9e4edd3fa7f82523c38261bbcf7810232f964cb6a58e5209a16d42
description: Use this statement in the developer console to upgrade contract type settings.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Upgrade Custom Settings to Contract Types for HINS Winter '23 and Later Releases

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