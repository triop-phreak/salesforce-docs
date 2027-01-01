---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 927c9d65a885a2cd223114ab9324127bd2998b1e865960b673473b5192c8658f
title: Upgrade Custom Settings to Contract Types for Vlocity Government Summer '22
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_upgrade_custom_settings_to_contract_types_for_vlocitygovernment_summer22__363900.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_upgrade_custom_settings_to_contract_types_for_vlocitygovernment_summer22__363900.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4ca984bd2bef68f82902367f71ae9ff947c8bb3cd005b5602fbce5464359b651
description: Use this statement in the developer console to upgrade contract type settings.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Upgrade Custom Settings to Contract Types for Vlocity Government Summer '22

Use this statement in the developer console to upgrade contract type settings.

1. From the Setup menu, choose **Developer Console**.
2. From the Debug menu, choose **Open Execute Anonymous Window**.
3. Paste the following statement into the Enter Apex Code dialog box:
    
    ```
    vlocity_ps.CmPostInstallClass.upgradeCustomSettingsToContractTypes();
    ```
4. Select the entire statement.
5. Click **Execute Highlighted**.
6. Close the Developer Console.