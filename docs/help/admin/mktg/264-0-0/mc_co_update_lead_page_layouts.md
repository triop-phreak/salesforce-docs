---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 15a877f3ecae6e0bfb8828c983eb77ac8f7f3592f3bad8c8dd7faab0206edc07
title: Update Lead Page Layouts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_co_update_lead_page_layouts.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_co_update_lead_page_layouts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f20cc35513a74fa236fe12f7ee3f9698a0fa59f87ff70294b0ea1c1c7ba35cba
description: Configure the lead page to ensure Marketing Cloud Connect users can see the relevant Marketing Cloud Connect fields.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Update Lead Page Layouts

Configure the lead page to ensure Marketing Cloud Connect users can see the relevant Marketing Cloud Connect fields.

The Sales or Service Cloud admin performs this task to update the page layouts for contacts and leads to include Marketing Cloud Connect functionality.

1. In the Salesforce CRM org click **Setup**.
2. Enter Users in the Quick Find box and select **Users** under Build > Customize > Leads.
3. Click **Page Layouts**.
4. Under Lead Page Layout, click **Edit** next to Lead Layout.
5. In the layout you selected, from the tool palette options select **Related Lists.**
6. Drag **Email Sends** from the palette to the Additional Information section of the lead page layout to create a new related list.
7. Drag **Individual Email Results** to the same section.
8. Select **Visualforce Pages** from the palette options.
9. Drag **LeadActions** from the palette to the Description Information section of the Lead page.
10. Click **Save**.
11. Click **Yes** to **Overwrite Users’ Related List Customizations?**