---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: db8a6db8c1a1341f458e29e9bf7e99de93648aeba6e3d8f2b62b230b2efb2834
title: "Optional: EnableLegacyOmniscriptDesignerForLWC Setting for HINS Spring '22"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_optionalenablelegacyomniscriptdesignerforlwc_setting_for_hins_spring22_358425.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_optionalenablelegacyomniscriptdesignerforlwc_setting_for_hins_spring22_358425.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: efa2fca0d4ba099faa9ccef3330c70e0703877b75afa5b29f10cf3f47e04ca70
description: If the Omnistudio Perm is enabled in your org, then you need to configure the EnableLegacyOmniscriptDesignerForLWC setting to activate the latest Generic Document Generation Omniscript.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Optional: EnableLegacyOmniscriptDesignerForLWC Setting for HINS Spring '22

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