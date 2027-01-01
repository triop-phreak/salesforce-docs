---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 378390ee7ed06f9c47bd42d723907c18c327a0119310c883438171ac72a98de1
title: "Optional: ShowLegacyOmniStudioUi Setting for CME Spring '22"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_optional__showlegacyomnistudioui_setting_for_cme_spring__22_la__new_topic.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_optional__showlegacyomnistudioui_setting_for_cme_spring__22_la__new_topic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c8deb09bd716a685eccf732962379e2493236cf36214f89a442d18da0870541d
description: If the OmniStudio Perm is enabled in your org, then you need to configure the ShowLegacyOmniStudioUi setting to install CLM Contract Cards successfully.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Optional: ShowLegacyOmniStudioUi Setting for CME Spring '22

If the OmniStudio Perm is enabled in your org, then you need to configure the ShowLegacyOmniStudioUi setting to install CLM Contract Cards successfully.

1. From Setup, in the Quick Find box, enter **Omni Interaction Configuration**.
2. Click **Omni Interaction Configuration**.
    
    The Omni Interaction Configuration window opens.
3. Click **New Omni Interaction Configuration** to add a variable.
4. Add the following details:
    
    - Label ShowLegacyOmnistudioUi
    - Name ShowLegacyOmnistudioUi
    - Value true
5. Click **Save**.