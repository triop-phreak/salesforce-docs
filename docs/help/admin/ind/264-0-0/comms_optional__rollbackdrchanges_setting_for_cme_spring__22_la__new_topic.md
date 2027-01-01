---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 58f700ba7d3e480559dc98cd0dd2defa423fd53cb38d1b70c77307a4dcb3e6cf
title: "Optional: RollbackDRChanges Setting for CME Spring '22"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_optional__rollbackdrchanges_setting_for_cme_spring__22_la__new_topic.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_optional__rollbackdrchanges_setting_for_cme_spring__22_la__new_topic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3e46ad1d71504d4d7895a207d4a171ef6056a46aabe839a87e0a49355e72b749
description: If the OmniStudio Perm is enabled in your org, then you need to configure the RollbackDRChanges setting. With the RollbackDRChanges value set to true, while generating the document, the OmniScript pulls the Omnistudio Data Mapper Transform values and maps the tokens with actual data in the document template.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Optional: RollbackDRChanges Setting for CME Spring '22

If the OmniStudio Perm is enabled in your org, then you need to configure the RollbackDRChanges setting. With the RollbackDRChanges value set to true, while generating the document, the OmniScript pulls the Omnistudio Data Mapper Transform values and maps the tokens with actual data in the document template.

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