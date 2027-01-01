---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 64e5e4878376e66321d1110a2ef8eca07a1c100fcccccd0a38de57960868f2a8
title: Create the Vlocity Document Template Library for CME Winter '23 and Later Releases
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_create_the_vlocity_document_template_library_for_cme_winter__23.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_create_the_vlocity_document_template_library_for_cme_winter__23.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1e63907e6b985dbd71265f41e534a02979584c2bc7453e5af188fb09edf82b23
description: You must create a Vlocity Document Template library to store the document templates that you create.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Create the Vlocity Document Template Library for CME Winter '23 and Later Releases

You must create a Vlocity Document Template library to store the document templates that you create.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_important.png)

Important

The admin user who completes this procedure must have **Salesforce CRM Content User** checked on their User Detail page in Setup. This checkbox is present if **Salesforce CRM Content** is enabled in Setup.

To enable users to access the files in the Document Template Library, you must add them as members. Or, you can create a group, grant access to the group, and add users to that group.

1. In the upper-right corner, click your profile name and choose **Switch to Salesforce Classic**.
2. Click the plus sign to open a list of all tabs.
3. Click **Libraries**.
4. Click **New**.
5. In the **Name** field, enter Vlocity Document Template Library.
6. In the **Unique Name** field, enter VlocityDocumentTemplateLibrary.
7. Click **Save and Add Members**.
    
    To generate documents using Omniscripts, Contracts, or any sObjects like Opportunity, Quote, Order, etc., users need to be added to the Vlocity Document Template library.
8. Select your administrative username, and click **add** to move it to the other column.
    
    If you don't see your username listed, it means you were added automatically.
9. Click **Next**. Or click **Cancel** if you don't see your username.
10. Optional: Change the library permissions for the user.
    
    Administrator level has read, write, and edit permissions and Author level has read, and write permissions.
11. Click **Save**.