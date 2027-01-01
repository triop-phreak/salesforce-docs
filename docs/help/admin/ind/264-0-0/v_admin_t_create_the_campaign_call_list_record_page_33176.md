---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b93f90a35456e7f17835298b79b76a91b8598a8ac45b5001cc1882f1e289d68a
title: Create the Campaign Call List Record Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_t_create_the_campaign_call_list_record_page_33176.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_t_create_the_campaign_call_list_record_page_33176.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 80f4a65398e6b3071c0a98dc04f4dc1c919390bd1650f87e5fab82d55e9478af
description: If you use ​Salesforce Industries Communications, Media, and Energy, you don't get the Vlocity Campaign Record Page by default. However, you can create it after you install the base Cards and assign the user profiles.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Create the Campaign Call List Record Page

If you use ​Salesforce Industries Communications, Media, and Energy, you don't get the Vlocity Campaign Record Page by default. However, you can create it after you install the base Cards and assign the user profiles.

If you use Vlocity Insurance or Vlocity Health, this page is provided by default and you don't need to create it.

To create the Vlocity Campaign Record Page:

1. Go to Setup and click the Home tab.
2. In the **Quick Find** box, type build.
3. Click **Lightning App Builder**.
4. Click **New**. The Create a New Lightning Page window appears.
5. Select **Record Page**, then click **Next**.
6. In the **Label** field, type Campaign Record Page.
7. In the **Object** field, type campaign and select **Campaign** from the list. Click **Next**.
8. Select **Header and One Region**, then click **Finish**. The new page opens.
9. Drag a **Highlights Panel** component into the top region of the page.
10. Drag a **Visualforce** component into the bottom region of the page.
11. In the **Visualforce Page Name** field, select **CampaignCallList**.
12. Change the **Height** to 600 pixels.
13. Click **Save**.
14. Click the **Activate** button. Follow the instructions in [Roll Out Your Custom Record Page to Your Users](https://trailhead.salesforce.com/en/content/learn/modules/lightning_app_builder/lightning_app_builder_recordpage#tdxn4tbk-heading5) in the Salesforce help.

Activate the Vlocity Campaign Record Page