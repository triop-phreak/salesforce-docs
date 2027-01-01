---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dee88a3c1e1db6970196058b97770f3605d75d50be34d4de50f4a15961f3069b
title: Create RollbackDRChanges Setting for Omnistudio Document Generation Spring '22
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/doc_gen_create_rollbackdrchanges_setting_for_foundation_document_generation_spring22_390228.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.doc_gen_create_rollbackdrchanges_setting_for_foundation_document_generation_spring22_390228.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0d5326619160e9548d6653f15580b8552321adc56343ab57fc9c935f1bc4392e
description: If the Omnistudio Perm is enabled in your org, then you need to configure the RollbackDRChanges setting.
products:
  - Omnistudio Document Generation
release: "264"
---
# Create RollbackDRChanges Setting for Omnistudio Document Generation Spring '22

If the Omnistudio Perm is enabled in your org, then you need to configure the RollbackDRChanges setting.

With the RollbackDRChanges value set to true, while generating the document, the Omniscript pulls the Omnistudio Data Mapper Transform values and maps the tokens with actual data in the document template.

1. From Setup, in the Quick Find box, enter **Omni Interaction Configuration**.
2. Click **Omni Interaction Configuration**.
    
    The Omni Interaction Configuration window opens.
3. Click **New Omni Interaction Configuration** to add a variable.
4. Add the following details:
    
    - Label RollbackDRChanges
    - Name RollbackDRChanges
    - Value true
5. Click **Save**.