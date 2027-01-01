---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: de8621ae9576715c068a2bc4424597d8a33b29967985ba4cbd777dea82a7539c
title: Allow Grantseekers to See Funding Requests and Requirements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/gm_create_sharing_set.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.gm_create_sharing_set.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e4357509031e1831e1b155dd8fb6ae1332adf2b907a2f2786c56bc4272a3bb98
description: If you used the Grants Management and Build Community installer, you already have a sharing set that gives external users, such as a grantseekers, Read access to the Funding Request and Requirement objects based on the user’s Account or Contact.
products:
  - Nonprofit
release: "264"
---
# Allow Grantseekers to See Funding Requests and Requirements

If you used the Grants Management and Build Community installer, you already have a sharing set that gives external users, such as a grantseekers, Read access to the Funding Request and Requirement objects based on the user’s Account or Contact.

If you didn’t use the _Grants Management and Build Community_ installer, you can create a similar sharing set.

1. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-grants_management-264-0-0-production-enus/c86830f3-b90b-4e81-80f7-ed93206781af/resources-product/images/setup.png), then click **Setup**.
2. Enter Digital Experiences in the Quick Find box, then click **Settings**.
3. Click **New** next to Sharing Sets.
4. Enter a Label. For example, Grantseeker Sharing Set.
5. Press tab to autofill the Sharing Set Name.
6. Optionally, enter a Description.
7. Select the profiles this sharing set applies to. For example, **Grantseeker Plus Login**.
8. Click **Add** to move the profiles to Selected Profiles.
9. Select the objects this sharing set applies to. For example, **Funding Request** and **Requirement**.
10. Click **Add** to move the objects to Selected Objects.
11. Click **Set Up** next to the object name, then make the following configurations.
    
    1. For Funding Request:
        
        1. Select **Contact** from User.
        2. Select **outfunds\_\_Applying\_Contact\_\_c** from Target Funding Request.
        3. Select **Read Only** for the Access Level.
        4. Click **Update**.
    2. For Requirements:
        
        1. Select **Contact** from User.
        2. Select **outfunds\_\_Primary\_\_Contact\_\_c** from Target Requirement.
        3. Select **Read Only** for the Access Level.
        4. Click **Update**.
12. Click **Save**.