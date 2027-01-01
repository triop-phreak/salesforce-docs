---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4f61487988d5d585f49d7d92a6144ffee86990a5c79be01e877c1f0e410bc085
title: Create the Docgen Document Template Library for Omnistudio Document Generation Spring '22
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/doc_gen_create_docgen_document_template_library_foundation_docgen_spring22.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.doc_gen_create_docgen_document_template_library_foundation_docgen_spring22.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 43716bb7a84a4702a26ba7345c9a1493b50ed473883aa57b6f2ba3e1d38afbb6
description: You can create Document Template Library to store the Document Templates.
products:
  - Omnistudio Document Generation
release: "264"
---
# Create the Docgen Document Template Library for Omnistudio Document Generation Spring '22

You can create Document Template Library to store the Document Templates.

Create the Docgen Document Template Library that stores the Document Templates you create.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation-264-0-0-production-enus/52c76a1d-00c2-4675-8499-1a000b30f43a/images/icon_important.png)

Important

The admin user who completes this procedure must have **Salesforce CRM Content User** checked on their User Detail page in Setup. This checkbox is present if **Salesforce CRM Content** is enabled in Setup.

To enable users to access the files in the Document Template Library, you must add them as members. Or, you can create a group, grant access to the group, and add users to that group.

1. In the upper-right corner, click your profile name and choose **Switch to Salesforce Classic**.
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