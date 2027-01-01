---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9777bea385b7e37473718bc2db439530ba0c54c75402c8039b354f48bb2c509a
title: Upgrade Custom Settings to Contract Types for Vlocity Government Winter '23 and Later Releases
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_pu_upgrade_custom_settings_to_contract_types_for_vlocitygovernment_winter_23.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_pu_upgrade_custom_settings_to_contract_types_for_vlocitygovernment_winter_23.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 06b2ff5121c14041600cc39395f9eabe691dcc1a251eace677a5720e6e2a0dab
description: Use this statement in the developer console to upgrade contract type settings.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Upgrade Custom Settings to Contract Types for Vlocity Government Winter '23 and Later Releases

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