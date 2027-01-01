---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a6ea448757f0605e392cd3b43da5eff4d94799da39ba8154c354cc21e6c1dd3f
title: "Optional: ShowLegacyOmniStudioUi Setting for HINS Winter '23 and Later Releases"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_pi_optionalshowlegacyomnistudioui_setting_for_hins_winter_23.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_pi_optionalshowlegacyomnistudioui_setting_for_hins_winter_23.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 28f64f7591eabe61fd86e27723144984cfe743e04bc7e2add9eae0ca93697ae7
description: If the Omnistudio Perm is enabled in your org, then you need to configure the ShowLegacyOmniStudioUi setting to install Vlocity CLM Contract Cards successfully.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Optional: ShowLegacyOmniStudioUi Setting for HINS Winter '23 and Later Releases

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