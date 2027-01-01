---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c64367db1b39ee1d42934cb8bb20522b8af48240bc94c9bc81d71f27c9259b5c
title: "Optional: ShowLegacyOmniStudioUi Setting for CME Winter '23 and Later Releases"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_optional__showlegacyomnistudioui_setting_for_cme_winter__23.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_optional__showlegacyomnistudioui_setting_for_cme_winter__23.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bfedf50309d9e2ff89b79c5644d30143e9353b3171adeebc78031b09e19a7091
description: If the Omnistudio Perm is enabled in your org, then you need to configure the ShowLegacyOmniStudioUi setting to install Vlocity CLM Contract Cards successfully.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Optional: ShowLegacyOmniStudioUi Setting for CME Winter '23 and Later Releases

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