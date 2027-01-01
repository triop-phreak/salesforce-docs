---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 08de4d72fe4a8231e60072c0e564e6e4af71dd9f3310feb4d51ab86076dbae5e
title: Editing a Levels Template for Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/seeding_o_edit_levels_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.seeding_o_edit_levels_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ca4bdf02f4c9428d1fadfc4cacdf46f71c4d3cfb336c9e8955d5977e3a0792ac
description: When opening an existing Levels seeding template, it opens in view-only mode. You can edit a seeding template if another user isn't editing the template. Master admins can edit locked templates.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Editing a Levels Template for Salesforce

When opening an existing Levels seeding template, it opens in view-only mode. You can edit a seeding template if another user isn't editing the template. Master admins can edit locked templates.

## View Mode

In view-only mode, you can export the seeding template's levels hierarchy and run seeding jobs. If your template contains multiple roots, you can generate a preview for all the templates roots at once. by clicking the **Regenerate All** link. If this template is being used in a scheduled seeding job, the Scheduled seed icon is displayed above the Template Builder tab's border on the right. In this icon, click ![Scheduled](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/own_from_salesforce/images/seeding_o_i_schedule.png) to open the Scheduled tab in a new browser tab.

In the Template Builder tab, when viewing a seeding template that is locked by another user for editing, the Lock icon appears in the upper right of the UI. Users that are assigned the Master Admin role can use the **Make me editor** link. Master Admin users can access this link by hovering over the. This link then expands and shows a message about the template being locked for edit, followed by the **Make me editor** link.

Clicking **Make me editor**:

- Refreshes the display of the seeding template to present the latest state of the template
- Keeps the template in Edit mode
- Assigns the Master Admin user as the template's current editor, who can then modify the template and, also, publish the template

## Edit Mode

While a template is in Edit mode, it is locked, and other users can't edit it.

![Edit Levels template](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/own_from_salesforce/images/seeding_o_edit_levels_template.png)

If you are not authorized to view production data, you cannot modify both the **Template Source** field and the **Anonymization Template** field.

When running a seeding job using a seeding template that is in Edit mode, the seeded data is according to the template as currently displayed in the editor (other users would run a seeding job using the published version of this seeding template, if a published version exists). If this template is being used in a scheduled seeding job, the Schedule seed icon is displayed above the Template Builder tab's border on the right. In this icon, click ![Scheduled](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/own_from_salesforce/images/seeding_o_i_schedule.png) to open the Scheduled tab in a new browser tab. Click **Edit** to edit the template. In edit mode, you can make changes without disturbing other users from using the published version of the template to run seeding jobs. Editing changes that you make are not published until you click **Save**. Click ![Discard Changes](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/own_from_salesforce/images/seeding_o_i_undo_schedule.png) to discard your changes and return to the last saved display.