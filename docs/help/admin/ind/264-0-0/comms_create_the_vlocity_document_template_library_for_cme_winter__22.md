---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cbef87bb7f539e04c4116efbb735109b287dfc16b3b9a2fb3da644903548ab7d
title: Create the Vlocity Document Template Library for CME Winter '22
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_create_the_vlocity_document_template_library_for_cme_winter__22.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_create_the_vlocity_document_template_library_for_cme_winter__22.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d9c15ef5201aa67d4cd375eb0cc157220eca9b6d3d402101ac85223d2d66ee67
description: You must create a Vlocity Document Template library to store the document templates that you create.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Create the Vlocity Document Template Library for CME Winter '22

You must create a Vlocity Document Template library to store the document templates that you create.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_important.png)

Important

The admin user who completes this procedure must have **Salesforce CRM Content User** checked on their User Detail page in Setup. This checkbox is present if **Salesforce CRM Content** is enabled in Setup.

To enable users to access the files in the Document Template Library, you must add them as members. Or, you can create a group, grant access to the group, and add users to that group.

1. In the upper-right corner, click your profile name and choose **Switch to Salesforce Classic**.
2. Click the plus sign to open a list of all tabs.
3. Click **Libraries**.
4. Click **New**.
    
    ![The New button on My Libraries.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/mylibraries.png)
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