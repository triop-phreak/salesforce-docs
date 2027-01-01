---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 596a6cd29509152f0e6c94361a84a2df371e2caf958a700f2b98b81557e8dc1b
title: "Optional: RollbackDRChanges Setting for CME Winter '23 and Later Releases"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_optional__rollbackdrchanges_setting_for_cme_winter__23.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_optional__rollbackdrchanges_setting_for_cme_winter__23.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fb5a780c08b0ea82aee652188b149ed6b1e773b7bd02ad0f3d9d8b55c11f6f67
description: If the Omnistudio Perm is enabled in your org, then you need to configure the RollbackDRChanges setting. With the RollbackDRChanges value set to true, while generating the document, the Omniscript pulls the Omnistudio Data Mapper Transform values and maps the tokens with actual data in the document template.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Optional: RollbackDRChanges Setting for CME Winter '23 and Later Releases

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