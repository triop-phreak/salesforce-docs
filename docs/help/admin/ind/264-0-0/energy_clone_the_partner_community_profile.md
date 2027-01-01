---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 86c88236250f7876b5d78ad375b85029748d820e255ca8721fec21ee2f980b23
title: Clone the Partner Community Profile
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_clone_the_partner_community_profile.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_clone_the_partner_community_profile.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 912e8010c8d6dc0f52c2bd9a3ba7e76c5d3fdd22b9236f7eb0137b2cf9e75551
description: Create a custom profile for the contractor by cloning the partner community profile and assigning additional permissions.
products:
  - Energy and Utilities
release: "264"
---
# Clone the Partner Community Profile

Create a custom profile for the contractor by cloning the partner community profile and assigning additional permissions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/images/icon_note.png)

Note You will use this cloned profile later when you create contractor user accounts.

1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
2. From the Profiles list, click **Partner Community User.**
3. On the Partner Community User profile page, click **Clone**.
4. In Profile Name, enter Energy Utilities Contractor User, and save your changes.
5. After you create the custom profile, from the Energy Utilities Contractor User profile page, select App Permissions, then click **Edit**.
6. In the Flow and Flow Orchestration section, enable **Run Flows**.
7. Save your changes.