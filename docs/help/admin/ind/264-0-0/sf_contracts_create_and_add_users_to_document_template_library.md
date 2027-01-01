---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b93edc7fde8f0bd545bf440978eac746388bfbd32e0a47404c071156e9cabd53
title: Create a Document Template Library for Salesforce Contracts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_create_and_add_users_to_document_template_library.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_and_add_users_to_document_template_library.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6954e344aa700536e0900edbba5b3b96d3b89c1400c6bb3dcbd163dae53ce131
description: Create the Docgen Document Template Library that stores the Document Templates you create and share them between users.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Create a Document Template Library for Salesforce Contracts

Create the Docgen Document Template Library that stores the Document Templates you create and share them between users.

The admin user who completes this procedure must have Salesforce CRM Content User selected on their User Detail page in Setup. The Salesforce CRM Content User checkbox is present if Salesforce CRM Content is enabled in Setup.To enable users to access the files in the Document Template Library, you must add them as members. Or, you can create a group, grant access to the group, and add users to that group.

1. In the upper-right corner, click your profile name and select **Switch to Salesforce Classic**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)
    
    Note If you create the library in Lightning Experience, the uploaded document template isn't linked to the library, and document generation returns an error.
2. Click the plus icon to open a list of all tabs, then click **Libraries**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)
    
    Note You can also reach the Libraries page with a URL. For example, if your org domain is acme, go to this URL in your browser:
    
    ```
    https://acme.my.salesforce.com/sfc/#workspaces
    ```
3. Click **New**.
4. In the Name field, enter Docgen Document Template Library.
5. In the Unique Name field, enter DocgenDocumentTemplateLibrary.
6. Click **Save and Add Members**.
    
    To generate documents using Omniscripts, Contracts, or any sObjects like Opportunity, Quote, Order, etc., users need to be added to the library.
7. Select each of the users that you created in the previous set, and click add to move it to the other column.
    
    If you don't see your username, it means you're already added.
8. Click **Next**.
9. Optional: Change the library permissions for the user.
    
    The administrator level has read, write, and edit permissions, and the Author level has read and write permissions.
10. Save your changes.
11. Click **Switch to Lightning Experience**.