---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0b7346b24f0f4f48ec312eb26b49b25d7827becc1a9a802479fa4c47e7ede330
title: "Optional: RollbackDRChanges Setting for HINS Winter '23 and Later Releases"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_pi_optionalrollbackdrchanges_setting_for_hins_winter_23.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_pi_optionalrollbackdrchanges_setting_for_hins_winter_23.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7aa262e4510593fd3aeac5dd51cff73b4775ba60c6aedf5b3c6ebe8115db5294
description: If the Omnistudio Perm is enabled in your org, then you need to configure the RollbackDRChanges setting. With the RollbackDRChanges value set to true, while generating the document, the Omniscript pulls the Omnistudio Data Mapper Transform values and maps the tokens with actual data in the document template.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Optional: RollbackDRChanges Setting for HINS Winter '23 and Later Releases

If the Omnistudio Perm is enabled in your org, then you need to configure the RollbackDRChanges setting. With the RollbackDRChanges value set to true, while generating the document, the Omniscript pulls the Omnistudio Data Mapper Transform values and maps the tokens with actual data in the document template.

To create a RollbackDRChanges setting, perform the following steps.

1. From Setup, in the Quick Find box, enter **Omni Interaction Configuration**.
2. Click **Omni Interaction Configuration**.
    
    The Omni Interaction Configuration window opens.
3. Click **New Omni Interaction Configuration** to add a variable.
4. Add the following details:
    
    - Label RollbackDRChanges
    - Name RollbackDRChanges
    - Value true
5. Click **Save**.