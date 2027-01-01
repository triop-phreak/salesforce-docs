---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8ffea6e21416078ee3a6bf4cce54bd9ef317ff043d1b15afe3ca86d7f285f329
title: "Optional: EnableLegacyOmniScriptDesignerForLWC Setting for CME Spring '22"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_optional__enablelegacyomniscriptdesignerforlwc_setting_for_cme_spring__22_la__new_topic.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_optional__enablelegacyomniscriptdesignerforlwc_setting_for_cme_spring__22_la__new_topic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3c5ac38795aa005340790930b663bd3ff2831b9378bc46b0a01262cf7a769506
description: If the OmniStudio Perm is enabled in your org, then you need to configure the EnableLegacyOmniScriptDesignerForLWC setting to activate the latest Generic Document Generation OmniScript.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Optional: EnableLegacyOmniScriptDesignerForLWC Setting for CME Spring '22

If the OmniStudio Perm is enabled in your org, then you need to configure the EnableLegacyOmniScriptDesignerForLWC setting to activate the latest Generic Document Generation OmniScript.

1. From Setup, in the Quick Find box, enter **Omni Interaction Configuration**.
2. Click **Omni Interaction Configuration**.
    
    The Omni Interaction Configuration window opens.
3. Click **New Omni Interaction Configuration** to add a variable.
4. Add the following details:
    
    - Label EnableLegacyOmniscriptDesignerForLWC
    - Name EnableLegacyOmniscriptDesignerForLWC
    - Value true
5. Click **Save**.