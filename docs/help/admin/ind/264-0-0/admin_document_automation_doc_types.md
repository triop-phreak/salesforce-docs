---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 86836b2264fe85cd23bf6e7cd57981aab94e2e0e51012a9dd6f97c1bd3ed2056
title: Set Up a Document Type
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_document_automation_doc_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_document_automation_doc_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b89f547cc8060d1492eb2ece411f95dd19b24d8c2a84763c7bea2f1ea8203f00
description: Set up a document type to hold the data you’re extracting from incoming documents. We start with a document type to handle patient referrals. You can use the same steps to create document types for any kind of data you anticipate working with.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Set Up a Document Type

Set up a document type to hold the data you’re extracting from incoming documents. We start with a document type to handle patient referrals. You can use the same steps to create document types for any kind of data you anticipate working with.

1. Turn on the Document Checklist functionality.
    
    In Setup, search for Document Checklist Settings and switch the **Checklist Items with Attachments** slider to **On**.
2. Create the appropriate document checklist items for the information you’re working with.
    
    See [Create a Document Checklist Item](https://help.salesforce.com/articleView?id=user_create_dci.htm&language=en_US) for details.
3. Create a document type to handle patient referrals.
    
    In Setup, find the Document Type page. Click **New Document Type** and give your document type a name, such as Patient Referral.
4. Assign the permissions users need to work with documents and forms.
    
    For patient referrals, these users typically are case managers or intake coordinators.
    
    1. Assign the Document Checklist license to the user or group that work with forms and documents.
    2. Assign the Document Checklist permission set to the user or group.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-intelligent_document_automation-264-0-0-production-enus/17c02b87-0031-4dda-a5a4-3dab109317eb/images/icon_note.png)

Note If you add a custom field to the Received Document object and make it a required field, you must set a default value for it. If you don’t, manual upload will fail.