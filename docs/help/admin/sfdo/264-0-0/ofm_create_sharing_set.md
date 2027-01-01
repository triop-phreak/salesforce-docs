---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: facfeff0402960e2d0db8bfa71131d7e1e8281a83fbda488ac9c50ad4a5acdb2
title: Allow Fundseekers to See Funding Requests and Requirements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ofm_create_sharing_set.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ofm_create_sharing_set.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 622dea66a920d48c59a6b5c0e362ccf87962d148afab6ce5332ee39cee10937c
description: If you used the Outbound Funds Module Fundseeker Starter Portal Template and Build Site installer, you already have a sharing set that gives external users, such as a fundseekers, Read access to the Funding Request and Requirement objects based on the user’s Account or Contact.
products:
  - Nonprofit
release: "264"
---
# Allow Fundseekers to See Funding Requests and Requirements

If you used the Outbound Funds Module Fundseeker Starter Portal Template and Build Site installer, you already have a sharing set that gives external users, such as a fundseekers, Read access to the Funding Request and Requirement objects based on the user’s Account or Contact.

If you used the _Outbound Funds Module Fundseeker Starter Portal Template_ installer, you can create a similar sharing set.

1. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-outbound_funds_module-264-0-0-production-enus/919b8a7c-5844-40b6-86b6-ecadba524e88/resources-product/images/setup.png), then click **Setup**.
2. Enter Digital Experiences in the Quick Find box, then click **Settings**.
3. Click **New** next to Sharing Sets.
4. Enter a Label. For example, Fundseeker Sharing Set.
5. Press tab to autofill the Sharing Set Name.
6. Optionally, enter a Description.
7. Select the profiles this sharing set applies to. For example, **Fundseeker Plus Login**.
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
        2. Select **outfunds\_\_Assigned\_\_c.Contact** from Target Requirement.
        3. Select **Read Only** for the Access Level.
        4. Click **Update**.
12. Click **Save**.