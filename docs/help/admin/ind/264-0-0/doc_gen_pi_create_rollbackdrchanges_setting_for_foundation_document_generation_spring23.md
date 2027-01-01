---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b2c52f3688165ebe1a0b87e150709fada4f8fbfe6794dffe5bccc302c8f10ee4
title: Create RollbackDRChanges Setting for Omnistudio Document Generation Spring '23 and later releases
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/doc_gen_pi_create_rollbackdrchanges_setting_for_foundation_document_generation_spring23.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.doc_gen_pi_create_rollbackdrchanges_setting_for_foundation_document_generation_spring23.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dc400cfc8fbb3ca5733898c82f4438b173203d662b2c00a0e11041107707de49
description: If the Omnistudio Perm is enabled in your org, then you need to configure the RollbackDRChanges setting.
products:
  - Omnistudio Document Generation
release: "264"
---
# Create RollbackDRChanges Setting for Omnistudio Document Generation Spring '23 and later releases

If the Omnistudio Perm is enabled in your org, then you need to configure the RollbackDRChanges setting.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation-264-0-0-production-enus/52c76a1d-00c2-4675-8499-1a000b30f43a/images/icon_note.png)

Note Set RollbackDRChanges to true only if Managed Package Runtime is enabled. To verify, go to Setup, enter OmniStudio Settings in the Quick Find box, and confirm that Managed Package Runtime is enabled.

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