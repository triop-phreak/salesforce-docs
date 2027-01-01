---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f5776ec0dcf821c9cb1a0698e35205b83fc12be74af4336bcc641930bf1e84a0
title: Upgrade Custom Settings to Contract Types for Vlocity Government Winter '22
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_upgrade_custom_settings_to_contract_types_for_vlocitygovernment_winter22_364390.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_upgrade_custom_settings_to_contract_types_for_vlocitygovernment_winter22_364390.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e1182b47a98032b5017f8d9cf568b4d27117f26c57ce8066a7e67de98edd353f
description: Use this statement in the developer console to upgrade contract type settings.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Upgrade Custom Settings to Contract Types for Vlocity Government Winter '22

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