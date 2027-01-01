---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2660843c8b1f939bb8e144ac0295aed9502f8976f07213e6f9a4eb17d955ce7c
title: Update Contact Page Layouts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_co_update_contact_page_layouts.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_co_update_contact_page_layouts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a9f0464612be63e7e7e2dd29690d1e0a13e95daeec10b01a067b84def3afc369
description: Configure the contact page to ensure Marketing Cloud Connect users can see the relevant Marketing Cloud Connect fields.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Update Contact Page Layouts

Configure the contact page to ensure Marketing Cloud Connect users can see the relevant Marketing Cloud Connect fields.

The Sales or Service Cloud admin performs this task to update the page layouts for contacts and leads to include Marketing Cloud Connect functionality.

1. In the Salesforce CRM org click **Setup**.
2. Enter Users in the Quick Find box and select **Users** under Build > Customize> Contacts.
3. Click **Page Layouts**.
4. Under Lead Page Layout, click **Edit** next to Contact Layout.
5. In the layout you selected, from the tool palette options select **Related Lists.**
6. Drag **Email Sends** from the palette to the Additional Information section of the lead page layout to create a new related list.
7. Drag **Individual Email Results** to the same section.
8. Select **Visualforce Pages** from the palette options.
9. Drag **ContactActions** from the palette to the Description Information section of the Contact page.
10. Click **Save**.
11. Click **Yes** to **Overwrite Users’ Related List Customizations?**