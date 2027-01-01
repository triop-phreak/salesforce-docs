---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: babd1445670c2c36fd71ab1e9aa2753fcfe13ca7d4c4b1ec60d50d02aa87c3db
title: "Optional: RollbackDRChanges Setting for HINS Spring '22"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_optionalrollbackdrchanges_setting_for_hins_spring22_358395.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_optionalrollbackdrchanges_setting_for_hins_spring22_358395.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1eaf15b0684f7fda7a9c3a3cf5e8ea4d4fc8ced3f88ff807ecfc9980b22d29ca
description: If the Omnistudio Perm is enabled in your org, then you need to configure the RollbackDRChanges setting. With the RollbackDRChanges value set to true, while generating the document, the Omniscript pulls the Omnistudio Data Mapper Transform values and maps the tokens with actual data in the document template.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Optional: RollbackDRChanges Setting for HINS Spring '22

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