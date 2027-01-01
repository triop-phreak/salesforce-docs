---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f8584ce5c109be2fc5df7fff8ff0d16e33284b4c174bc4c4c02a5c718413d48d
title: "Optional: ShowLegacyOmniStudioUi Setting for HINS Spring '22"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_optionalshowlegacyomnistudioui_setting_for_hins_spring22_358454.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_optionalshowlegacyomnistudioui_setting_for_hins_spring22_358454.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e175b7e9212610ae64e24555afaf923ce0558ba1b065e4f1d291ba848d993337
description: If the Omnistudio Perm is enabled in your org, then you need to configure the ShowLegacyOmniStudioUi setting to install Vlocity CLM Contract Cards successfully.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Optional: ShowLegacyOmniStudioUi Setting for HINS Spring '22

If the Omnistudio Perm is enabled in your org, then you need to configure the ShowLegacyOmniStudioUi setting to install Vlocity CLM Contract Cards successfully.

1. From Setup, in the Quick Find box, enter **Omni Interaction Configuration**.
2. Click **Omni Interaction Configuration**.
    
    The Omni Interaction Configuration window opens.
3. Click **New Omni Interaction Configuration** to add a variable.
4. Add the following details:
    
    - Label ShowLegacyOmniStudioUi
    - Name ShowLegacyOmniStudioUi
    - Value true
5. Click **Save**.