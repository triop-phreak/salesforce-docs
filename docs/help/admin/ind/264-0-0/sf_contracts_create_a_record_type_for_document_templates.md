---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 538d3226e5cbe7214985fd21cfb704746d8210bd69b61f9fd94ea6ca31276236
title: Create a Record Type for Salesforce Contracts Document Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_create_a_record_type_for_document_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_a_record_type_for_document_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0d2a37277d0ac47e5031a602f0a06cf44dbe33d7f77fa86a813d4cdb74354139
description: Create a corresponding record type for the document template object, if you have integrated Microsoft 365 Azure account with Salesforce and want to use Microsoft 365 editor to create document templates.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Create a Record Type for Salesforce Contracts Document Templates

Create a corresponding record type for the document template object, if you have integrated Microsoft 365 Azure account with Salesforce and want to use Microsoft 365 editor to create document templates.

1. Create a sample Microsoft Word (.docx) template.
    
    See [Create a Microsoft Word or Microsoft PowerPoint Template for Omnistudio Document Generation](https://help.salesforce.com/s/articleView?id=ind.doc_gen_create_foundation_ms_word_or_ms_powerpoint_template.htm&language=en_US).
2. Go to Setup, then click **Object Manager**.
3. In the Quick Find box, search for Document Template.
4. Click **Document Template** and then **Record Types**.
5. Enter these details:
    1. **Record Type Label**: Enter a label for the record type.
        
        For example, CLM.
    2. **Record Type Name**: Enter a name for the record type.
        
        For example, CLM.
    3. Select **Active**.
    4. Select **Make Available** for the user profiles that you want to provide the ability to create and clone records of the record type, or assign the record type to existing records.
6. Click **Next**.
7. Select **Document Template Layout** in Apply one layout to all profiles.
8. Save your changes.