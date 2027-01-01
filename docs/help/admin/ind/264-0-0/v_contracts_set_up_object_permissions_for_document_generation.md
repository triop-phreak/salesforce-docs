---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8d5b14d6498f8c4579b4a65558fda874f42ce482345fd8a28bc2a0c81f629bbe
title: Set Up Object Permissions for Document Generation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_set_up_object_permissions_for_document_generation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_set_up_object_permissions_for_document_generation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 65a6232877e7efffe12f3fa5934f69ab0aa293710e6abcf81259f5cb3c6230b0
description: Vlocity recommends that you set up a permission set for document generation, and assign it to the guest user profile. This is the best practice instead of adding these configurations directly to a profile.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Set Up Object Permissions for Document Generation

Vlocity recommends that you set up a permission set for document generation, and assign it to the guest user profile. This is the best practice instead of adding these configurations directly to a profile.

You can create other permission sets depending on your business needs, and combine all of them to create one permission group for the guest user.

The guest user requires access to **Document Templates** and **Document Template Sections** for document generation. Vlocity recommends that you create a permission set and assign it to the guest user profile.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)

Note

You can use the Vlocity Installation Assistant to create the document templates permission set automatically if you don't want to manually create it by completing the following procedure.

In the Vlocity Installation Assistant, go to the step called "Create Guest User Omniscript Permission Set" and click **Complete Step**. Vlocity automatically creates this permission set for you. However, you must still add the document generation permission set to the guest user profile.

1. From Setup, in the Quick Find box, enter **Permission**.
2. Click **Permission Sets**.
3. Click **New**.
4. In the **Label** field, enter a name (Example: Vlocity CLM Guest User).
5. Keep the **API Name** default.
6. Click **Save**.
7. Click **Object Settings**.
8. Click **Document Templates**.
9. Click **Edit**.
10. In the **Object Permissions** section, select the **Read** checkbox.
11. In the **Field Permissions** section, select **Read** access for all the fields.
    
    ![Field Permissions under Permission Sets.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/permissionset.jpg)
12. Click **Save**.
13. Repeat Steps 7–11 for **Document Template Sections**.