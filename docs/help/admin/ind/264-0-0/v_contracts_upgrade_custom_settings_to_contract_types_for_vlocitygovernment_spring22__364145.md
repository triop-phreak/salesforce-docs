---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1b56e85c25365b6a42981ee672b448856b346e7986943d07a62d6c3ae6c579a3
title: Upgrade Custom Settings to Contract Types for Vlocity Government Spring '22
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_upgrade_custom_settings_to_contract_types_for_vlocitygovernment_spring22__364145.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_upgrade_custom_settings_to_contract_types_for_vlocitygovernment_spring22__364145.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a2f9ff2b05cc215389e972e08f6649873d92f6d0c0fc7b880199ed727c8bed39
description: Use this statement in the developer console to upgrade contract type settings.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Upgrade Custom Settings to Contract Types for Vlocity Government Spring '22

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