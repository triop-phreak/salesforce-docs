---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b03d0766940a174d659f04a2529743ad21fab5526cdc4099da58ed55ba5292d3
title: Create a Shared Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_create_shared_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_create_shared_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aaeceebedf378c59029c9a49e7e7d58f0739d6e43e3fab8f90163325ae8b8050
description: Create a shared template from a journey that you created in Marketing Cloud Engagement Journey Builder.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Create a Shared Template

Create a shared template from a journey that you created in Marketing Cloud Engagement Journey Builder.

This feature isn’t supported in Single-Send journeys.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_tip.png)

Tip When you share a template, wait and random split activities are configured when the template user opens the template. Entry sources and some activities aren’t configured when others use this template.

To allow sharing, ask your admin to enable the Across Enterprise Sharing admin setting for your business unit.

1. Open the journey in edit mode and click ![the down arrow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/mc_journeys_and_automations/images/mc_jb_down_arrow.jpg).
2. Click **Save as Template**.
3. Click **Define Template Info**.
4. Enter a name and description. You can include instructions for other users.
5. To share the template with all business units in your enterprise, click and enable **Sharing**.
6. Click **Summary**.
7. Click **Create Template**.

- **[Share a Template](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_share_a_template.htm&release=264.0.0&type=5)**  
    Users with Create/Edit permission in Journey Builder can share the template when they create or edit it.
- **[Edit a Shared Template](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_edit_shared_template.htm&release=264.0.0&type=5)**  
    Users with Create/Edit permission in Journey Builder can edit a shared template. Existing journeys created from the template are not affected.
- **[Delete a Shared Template](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_delete_shared_template.htm&release=264.0.0&type=5)**  
    Users with Create/Edit permission in Journey Builder can delete shared templates from a business unit. When you delete a shared template, it is no longer available to any business unit. Existing journeys created from the template are not affected.