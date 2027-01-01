---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c84d5dfa1c33d0b08c68f9781e40148e4eff6cdf1a0290c6b0cd68e3a092e7eb
title: Upgrade Custom Settings to Contract Types for CME Winter '22
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_upgrade_custom_settings_to_contract_types_for_cme_winter__22.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_upgrade_custom_settings_to_contract_types_for_cme_winter__22.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7f645267fb2d17d312d17227947b3201bfd9f4f9277d36b27a49b62253b141b1
description: Use this statement in the developer console to install contract type custom settings for this release.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Upgrade Custom Settings to Contract Types for CME Winter '22

Use this statement in the developer console to install contract type custom settings for this release.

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