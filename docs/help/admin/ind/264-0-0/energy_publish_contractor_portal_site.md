---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a707de856a4508089f6851fc55abc26f1da326d292a5809bc9ab18232d7b070
title: Configure Workspaces and Publish Contractor Portal Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_publish_contractor_portal_site.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_publish_contractor_portal_site.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3abe9050f9b001e72c81bcb951cbf1f992647d855bca06996a7e4b86327ab667
description: Set up workspaces to allow only contractors to access and publish the Contractor Portal site. Publishing an Experience Builder site for the first time makes the site URL live and enables the login access for site members.
products:
  - Energy and Utilities
release: "264"
---
# Configure Workspaces and Publish Contractor Portal Site

Set up workspaces to allow only contractors to access and publish the Contractor Portal site. Publishing an Experience Builder site for the first time makes the site URL live and enables the login access for site members.

For more information about the workspaces in Experience Builder, see [Find Your Way Around Experience Workspaces](https://help.salesforce.com/s/articleView?id=experience.networks_workspaces.htm&type=5&language=en_US).

1. Set up Workspaces.
    1. In the All Sites list, click **Workspaces** for the new Contractor Portal site.
    2. On the Workspaces page of the new Digital Experience website, click **Administration**.
    3. In the Settings section, click **Activate**, and then click **OK**.
    4. On the left panel, click **Members**.
    5. In the Select Profiles section, in search, select **All**.
    6. Add **Energy Utilities Contractor User** from Available Profiles to Selected Profiles, and then save your changes.
2. Go to Setup.
3. In the Quick Find box, search for All Sites, and then click **All Sites**.
4. Find the new Contractor Portal, and click **Builder** in the Actions column.
5. Click **Publish**.

You receive an email when your contractor portal is published successfully. This may take several minutes.