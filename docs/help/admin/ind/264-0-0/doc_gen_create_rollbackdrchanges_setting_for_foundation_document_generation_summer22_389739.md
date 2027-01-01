---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f14b8d740bb24ccd836598f87040512a3f6ca1d744a82e2101e4f493eb5e0214
title: Create RollbackDRChanges Setting for Omnistudio Document Generation Summer '22
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/doc_gen_create_rollbackdrchanges_setting_for_foundation_document_generation_summer22_389739.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.doc_gen_create_rollbackdrchanges_setting_for_foundation_document_generation_summer22_389739.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f2b7594efad7c5b8578df3802df6f4eea3c21d2291f6015364e8159fda439c98
description: If the Omnistudio Perm is enabled in your org, then you need to configure the RollbackDRChanges setting.
products:
  - Omnistudio Document Generation
release: "264"
---
# Create RollbackDRChanges Setting for Omnistudio Document Generation Summer '22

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