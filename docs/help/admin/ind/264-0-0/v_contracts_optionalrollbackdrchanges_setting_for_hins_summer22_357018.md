---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2c00c61456a0ddb2226756d19964aa25aaf0cb6f5002076e7cc13c58624ba1ff
title: "Optional: RollbackDRChanges Setting for HINS Summer '22"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_optionalrollbackdrchanges_setting_for_hins_summer22_357018.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_optionalrollbackdrchanges_setting_for_hins_summer22_357018.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7359ee844eb65b0ce97e0cae59b1f0ab041248a9449f499fb2bf26aeee907595
description: If the Omnistudio Perm is enabled in your org, then you need to configure the RollbackDRChanges setting. With the RollbackDRChanges value set to true, while generating the document, the Omniscript pulls the Omnistudio Data Mapper Transform values and maps the tokens with actual data in the document template.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Optional: RollbackDRChanges Setting for HINS Summer '22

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