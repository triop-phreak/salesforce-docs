---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4a7d5cfe4f16e8228fce34fcad6bab8f7cdb10ada4a80dcef42c5dc3ad2c246c
title: "Optional: EnableLegacyOmniscriptDesignerForLWC Setting for HINS Winter '23 and Later Releases"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_pi_optionalenablelegacyomniscriptdesignerforlwc_setting_for_hins_winter_23.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_pi_optionalenablelegacyomniscriptdesignerforlwc_setting_for_hins_winter_23.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 82754285eeb312cea3794cc602cd28e06ed9b4d687d6c7d54b0eee997d61fb8f
description: If the Omnistudio Perm is enabled in your org, then you need to configure the EnableLegacyOmniscriptDesignerForLWC setting to activate the latest Generic Document Generation Omniscript.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Optional: EnableLegacyOmniscriptDesignerForLWC Setting for HINS Winter '23 and Later Releases

If the Omnistudio Perm is enabled in your org, then you need to configure the EnableLegacyOmniscriptDesignerForLWC setting to activate the latest Generic Document Generation Omniscript.

1. From Setup, in the Quick Find box, enter **Omni Interaction Configuration**.
2. Click **Omni Interaction Configuration**.
    
    The Omni Interaction Configuration window opens.
3. Click **New Omni Interaction Configuration** to add a variable.
4. Add the following details:
    
    - Label EnableLegacyOmniscriptDesignerForLWC
    - Name EnableLegacyOmniscriptDesignerForLWC
    - Value true
5. Click **Save**.