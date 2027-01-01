---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3f6a36f33b73593bf70328e5091f5c09e0acb6915e5ad59f372dc2143bd275f2
title: Upgrade Custom Settings to Contract Types for HINS Summer '22
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_upgrade_custom_settings_to_contract_types_for_hins_summer22_362279.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_upgrade_custom_settings_to_contract_types_for_hins_summer22_362279.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d2f79ed2c5fa86568e3330c4ee3d5234387fce8122f874c6ff730f9ef67fdf08
description: Use this statement in the developer console to upgrade contract type settings.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Upgrade Custom Settings to Contract Types for HINS Summer '22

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