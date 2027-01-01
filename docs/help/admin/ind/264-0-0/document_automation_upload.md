---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b8ed4c498fe3cbbd904371efbe167936019e7e44429079ec4c2828d07d47b072
title: Upload a Document
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/document_automation_upload.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.document_automation_upload.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: be0e05e5c0bdbac71faa552376797f0154c6eb00712a97d99c011cb99a2f9c87
description: Use the Received Documents view to add submitted documents to your collection.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Upload a Document

Use the Received Documents view to add submitted documents to your collection.

When you receive a fax, your fax vendor converts it to a digital file and delivers it to you. For these steps, let's assume the digital file is on your local computer.

1. From the App Picker, click **Received Documents**.
2. Click **Upload Documents** and find the electronic file on your computer.
    
    ![Received Documents list view](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-intelligent_document_automation-264-0-0-production-enus/17c02b87-0031-4dda-a5a4-3dab109317eb/intelligent_document_automation/images/document_automation_upload_list_view.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-intelligent_document_automation-264-0-0-production-enus/17c02b87-0031-4dda-a5a4-3dab109317eb/images/icon_note.png)
    
    Note Document upload is supported only for users, not groups. Document upload isn’t supported in Firefox.
3. From the Received Documents list view, open the document you just uploaded.
    
    Give the document a descriptive name, along with whatever other data your processes call for.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-intelligent_document_automation-264-0-0-production-enus/17c02b87-0031-4dda-a5a4-3dab109317eb/images/icon_note.png)
    
    Note Your Salesforce admin may have set up flows to populate some of the data automatically, such as the document number.

That's it: you've just received a document and you're ready to work with it. If your org has Intelligent Form Reader enabled, Salesforce has extracted the data and stored it in your Salesforce database.