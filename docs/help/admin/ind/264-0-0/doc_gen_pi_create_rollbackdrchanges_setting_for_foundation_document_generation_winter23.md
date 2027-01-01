---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2dc50da269a6102f7ab1a09f9b12c6b4d84d65d52270f95a261d4d1ab273c4e6
title: Create RollbackDRChanges Setting for Omnistudio Document Generation Winter '23
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/doc_gen_pi_create_rollbackdrchanges_setting_for_foundation_document_generation_winter23.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.doc_gen_pi_create_rollbackdrchanges_setting_for_foundation_document_generation_winter23.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 23582d315ee1194fc8d2818d480db3f3040feb9bf29d1581cc1f600a72b0e847
description: If the Omnistudio Perm is enabled in your org, then you need to configure the RollbackDRChanges setting.
products:
  - Omnistudio Document Generation
release: "264"
---
# Create RollbackDRChanges Setting for Omnistudio Document Generation Winter '23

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