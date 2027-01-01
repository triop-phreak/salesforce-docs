---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 16ac74cdf64e40f12225262389721b792983035ba5ddb1f368da8623ce12755d
title: "Optional: EnableLegacyOmniscriptDesignerForLWC Setting for HINS Summer '22"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_optionalenablelegacyomniscriptdesignerforlwc_setting_for_hins_summer22_357048.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_optionalenablelegacyomniscriptdesignerforlwc_setting_for_hins_summer22_357048.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 048baeeb43a2423eb9d3157bbf61d68380e76b108b10784ebca16c9c7104b3a3
description: If the Omnistudio Perm is enabled in your org, then you need to configure the EnableLegacyOmniscriptDesignerForLWC setting to activate the latest Generic Document Generation Omniscript.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Optional: EnableLegacyOmniscriptDesignerForLWC Setting for HINS Summer '22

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