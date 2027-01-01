---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 32c84078199804883640516fec47ddbfb7917b7f069f97556a662f3768c38e66
title: Upgrade Custom Settings to Contract Types for CME Spring '22
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_upgrade_custom_settings_to_contract_types_for_cme_spring__22.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_upgrade_custom_settings_to_contract_types_for_cme_spring__22.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8229322eb333a3256cf9c867d9b003437d8b29d43c6a4af6587da5a8bbea368e
description: Use the following statement in the developer console to install contract type custom settings for this release.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Upgrade Custom Settings to Contract Types for CME Spring '22

Use the following statement in the developer console to install contract type custom settings for this release.

1. Click the quick access menu (Setup gear icon), and click **Developer Console**.
2. From the Debug menu, choose **Open Execute Anonymous Window**.
3. Paste the following statement into the **Enter Apex Code** dialog box:
    
    ```
     vlocity_cmt.CmPostInstallClass.upgradeCustomSettingsToContractTypes();
    ```
    
    vlocity\_cmt is a namespace. Use the namespace for your org.
4. Select the entire statement.
5. Click **Execute Highlighted**.
6. Close the Developer Console.