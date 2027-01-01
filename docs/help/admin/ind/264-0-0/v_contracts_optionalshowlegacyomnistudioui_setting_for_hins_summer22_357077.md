---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b44ffe017ff4e4f1e829f33f4535e304372cdc943c742de7bb35077436379e90
title: "Optional: ShowLegacyOmniStudioUi Setting for HINS Summer '22"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_optionalshowlegacyomnistudioui_setting_for_hins_summer22_357077.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_optionalshowlegacyomnistudioui_setting_for_hins_summer22_357077.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 592b7060387662f5f3b84668434fd70a6959d1f1abb652536c7b0ee0e5de411c
description: If the Omnistudio Perm is enabled in your org, then you need to configure the ShowLegacyOmniStudioUi setting to install Vlocity CLM Contract Cards successfully.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Optional: ShowLegacyOmniStudioUi Setting for HINS Summer '22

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