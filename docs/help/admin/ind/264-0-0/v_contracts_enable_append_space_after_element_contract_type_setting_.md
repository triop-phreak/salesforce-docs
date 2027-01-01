---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c52b68cdd8a17b89be8d56b53d6789f9c35ef66d2e840d1179699a3b8297b82a
title: Enable Append Space After Element Contract Type Setting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_enable_append_space_after_element_contract_type_setting_.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_enable_append_space_after_element_contract_type_setting_.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c2ac60e3eebb4f7cad52b66216054d823e53bbf1f9d26799d21a5ba9b0a56834
description: In Winter ‘24 and Summer ‘23, for Vlocity Web Templates, you can use the AppendSpaceAfterElement contract type setting to add space between paragraphs in the generated .docx and .pdf documents.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Enable Append Space After Element Contract Type Setting

In Winter ‘24 and Summer ‘23, for Vlocity Web Templates, you can use the AppendSpaceAfterElement contract type setting to add space between paragraphs in the generated .docx and .pdf documents.

This feature is only applicable for release version 244.20 to 244.xx, and 246.9 to 246.xx.

1. Add AppendSpaceAfterElement contract type setting.
    1. Open the **Developer Console**.
    2. From the Debug menu, select **Open Execute Anonymous Window**.
    3. Paste this statement in the **Enter Apex Code** dialog box: `<namespace>.CmPostInstallClass.upgradeCustomSettingsToContractTypes();`.
    4. Select the statement, and then click **Execute Highlighted**.
    5. Close the Developer Console.
2. Enable AppendSpaceAfterElement contract type setting.
    1. From the App Launcher, open **Contract Types**.
    2. Click **Default**.
    3. Click **Edit** next to the AppendSpaceAfterElement setting and set the Setup Value to **Yes**.
    4. Save your changes.