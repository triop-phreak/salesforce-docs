---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e801d85558db42a290daaa2274ec2bc11f560353cf8f9e54d8b24d12ed33b930
title: Create the Docgen Document Template Library for Omnistudio Document Generation Spring '23 and later releases
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/doc_gen_pi_create_docgen_document_template_library_for_foundation_docgen_spring23.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.doc_gen_pi_create_docgen_document_template_library_for_foundation_docgen_spring23.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3b0123d86ccc448d1a910337605e2a5f15c2cee17747e8fa50325a675ea463a7
description: Create the Docgen Document Template Library that stores the Document Templates you create.
products:
  - Omnistudio Document Generation
release: "264"
---
# Create the Docgen Document Template Library for Omnistudio Document Generation Spring '23 and later releases

Create the Docgen Document Template Library that stores the Document Templates you create.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation-264-0-0-production-enus/52c76a1d-00c2-4675-8499-1a000b30f43a/images/icon_important.png)

Important

Add all the Users Who want to Generate Documents to the Library. The admin user who completes this procedure must have **Salesforce CRM Content User** checked on their User Detail page in Setup. This checkbox is present if **Salesforce CRM Content** is enabled in Setup. System Admin can be added with Administrator Access and Non-Admin Users can be added with Viewer Access.

To enable users to access the files in the Document Template Library, you must add them as members. Or, you can create a group, grant access to the group, and add users to that group.

1. In the upper-right corner, click your profile name and choose **Switch to Salesforce Classic**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation-264-0-0-production-enus/52c76a1d-00c2-4675-8499-1a000b30f43a/images/icon_note.png)
    
    Note If you create the library in Lightning Experience, the uploaded document template isn't linked to the library, and document generation returns an error.
2. Click the plus icon to open a list of all tabs, then click **Libraries**.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation-264-0-0-production-enus/52c76a1d-00c2-4675-8499-1a000b30f43a/images/icon_tip.png)
    
    Tip You can also reach the Libraries page with a URL. For example, if your org domain is `acme`, go to this URL in your browser:
    
    ```
    https://acme.my.salesforce.com/sfc/#workspaces
    ```
3. Click **New**.
4. In the **Name** field, enter Docgen Document Template Library.
5. In the **Unique Name** field, enter DocgenDocumentTemplateLibrary.
6. Click **Save and Add Members**.
    
    To generate documents using Omniscripts, Contracts, or any sObjects like Opportunity, Quote, Order, etc., users need to be added to the library.
7. Select your administrative user, and click **Add** to move it to the other column.
    
    If you don't see your username, it means you're already added.
8. Click **Next**.
9. Optional: Change the library permissions for the user.
    
    Administrator level has read, write, and edit permissions, and Author level has read and write permissions.
10. Click **Save**.