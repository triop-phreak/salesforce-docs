---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1c1b558b740bd578c27396a5066ebdfde9bca0af3a139ca925c1d8bc08cd26b3
title: Upgrade Custom Settings to Contract Types for CME Winter '23 and Later Releases
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_pu_upgrade_custom_settings_to_contract_types_for_cme_winter_23.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_pu_upgrade_custom_settings_to_contract_types_for_cme_winter_23.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e83aa157286fa27992999dacbdcddeb08c5404de40bac3812a46c3114413bb9a
description: Use the following statement in the developer console to install contract type custom settings for this release.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Upgrade Custom Settings to Contract Types for CME Winter '23 and Later Releases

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