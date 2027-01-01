---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 598e9828df4a9272d6a8f9f8d06a19f2438b0c62e2ba901eeb99e42f1ecea68b
title: "Optional: EnableLegacyOmniscriptDesignerForLWC Setting for CME Winter '23 and Later Releases"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_optional__enablelegacyomniscriptdesignerforlwc_setting_for_cme_winter__23.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_optional__enablelegacyomniscriptdesignerforlwc_setting_for_cme_winter__23.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 94ed1f489218540bba89a532d2adedb426df70b5ecd651554a4d1d54f9076a2c
description: If the Omnistudio Perm is enabled in your org, then you need to configure the EnableLegacyOmniscriptDesignerForLWC setting to activate the latest Generic Document Generation Omniscript.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Optional: EnableLegacyOmniscriptDesignerForLWC Setting for CME Winter '23 and Later Releases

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