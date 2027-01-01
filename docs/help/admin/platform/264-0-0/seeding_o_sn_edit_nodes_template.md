---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f9cc9e86625fdcadaffacc5a01e616a567124b50f17235c6649de42abb432662
title: Editing a Nodes Template for ServiceNow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/seeding_o_sn_edit_nodes_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.seeding_o_sn_edit_nodes_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c03c2aecd170bfc08d8f88b10e58ffc45f17b1b5d09c5400b6040fdd9be1b199
description: When opening an existing seeding template, it opens in view-only mode. You can edit a seeding template if another user isn't editing the template. Master admins can edit locked templates.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Editing a Nodes Template for ServiceNow

When opening an existing seeding template, it opens in view-only mode. You can edit a seeding template if another user isn't editing the template. Master admins can edit locked templates.

## View Mode

In view-only mode, you can export the seeding template's node (table) hierarchy and run seeding jobs. You can also manually initiate the recalculation of the template counts by clicking the **Recalculate** link.

If this template is being used in a scheduled seeding job, the Scheduled seeds icon is displayed above the Template Builder tab's border on the right. In this icon, click ![Scheduled](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/own_from_salesforce/images/seeding_o_i_schedule.png) to open the Scheduled tab in a new browser tab.

In the Template Builder tab, when viewing a seeding template that is locked by another user for editing, the Lock icon appears in the upper right of the UI. Users that are assigned the Master Admin role can use the **Make me editor** link. Master Admin users can find this link by hovering over the Lock icon. This expands and shows a message about the template being locked for edit, followed by the **Make me editor** link.

Clicking **Make me editor**:

- Refreshes the display of the seeding template to present the latest state of the template
- Keeps the template in Edit mode
- Assigns the Master Admin user as the template's current editor, who can then modify the template and, also, publish the template

## Edit Mode

While a template is in Edit mode, it is locked, and other users can't edit it.![Seeding template edit mode for ServiceNow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/own_from_salesforce/images/seeding_o_sn_template_edit_mode.png)

When running a seeding job using a seeding template that is in Edit mode, the seeded data is according to the template as currently displayed in the editor (other users would run a seeding job using the published version of this seeding template, if a published version exists). If this template is being used in a scheduled seeding job, the Schedule seed icon is displayed above the Template Builder tab's border on the right. In this icon, click ![Scheduled](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/own_from_salesforce/images/seeding_o_i_schedule.png) to open the Scheduled tab in a new browser tab. Click **Edit** to edit the template. In edit mode, you can make changes without disturbing other users from using the published version of the template to run seeding jobs. Editing changes that you make are not published until you click **Save**. Click ![Discard Changes](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/own_from_salesforce/images/seeding_o_i_undo_schedule.png) to discard your changes and return to the last saved display.