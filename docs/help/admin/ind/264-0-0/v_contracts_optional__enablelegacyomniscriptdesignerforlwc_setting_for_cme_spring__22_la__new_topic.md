---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5554e9cd18f7b4718be56d49cb9db5a488e4f9306ad80f0ffc93ad2d37ac3cda
title: "Optional: EnableLegacyOmniscriptDesignerForLWC Setting for CME Spring '22"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_optional__enablelegacyomniscriptdesignerforlwc_setting_for_cme_spring__22_la__new_topic.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_optional__enablelegacyomniscriptdesignerforlwc_setting_for_cme_spring__22_la__new_topic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8921c6f028eb59b0cbff944acf9d434f7935fb26fbed307c4f565873aebb5091
description: If the Omnistudio Perm is enabled in your org, then you need to configure the EnableLegacyOmniscriptDesignerForLWC setting to activate the latest Generic Document Generation Omniscript.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Optional: EnableLegacyOmniscriptDesignerForLWC Setting for CME Spring '22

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