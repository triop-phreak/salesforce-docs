---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 096c44b67b3482e77bf599b9d32d81b562030e18e5b1fd23d7539d3e7d12883f
title: Unfurling Slack Record Layouts with Data Sharing Options
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/slack/264-0-0/slack_apps_digital_hq_unfurlsrl.md
canonical_url: https://help.salesforce.com/s/articleView?id=slack.slack_apps_digital_hq_unfurlsrl.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b81c265f565414ee884094a3c9afa0c0c9c627f7226ac7dab738c79d1deef9b6
description: Understand the role of URL Unfurling Slack Record Layouts.
products:
  - Slack
  - Cross Cloud
release: "264"
---
# Unfurling Slack Record Layouts with Data Sharing Options

Understand the role of URL Unfurling Slack Record Layouts.

You can configure how unfurled links appear in Slack using Unfurling Slack Records and configuring data sharing options.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:29.563492063492063%">
          <col style="width:26.45502645502646%">
          <col style="width:43.98148148148149%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d14228e43">Unfurling Options</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d14228e46">Description</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d14228e49">Preview</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Unfurling Options" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14228e43 ">Do Not Share Data</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14228e46 ">The most secure option. A preview of the data isn’t shared to the
              channel.</td>

            <td data-label="Preview" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14228e49 ">The link isn’t unfurled.</td>

          </tr>
          <tr class="">
            <td data-label="Unfurling Options" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14228e43 ">Preview Button Only</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14228e46 ">Display only a preview button to open a window containing the
              record details. The window opens with the viewer’s permissions. Data
              isn’t displayed in the channel.</td>

            <td data-label="Preview" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14228e49 ">
              <div style="text-align:left;"><img style="width:200px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-slack-slack_apps-264-0-0-production-enus/1e1ed09c-1496-477f-8815-24f1d5eb1aa8/slack_apps/images/unfurl_view_preview.png" alt="Display only a preview button to open a modal containing the record details."></div>
            </td>

          </tr>
          <tr class="">
            <td data-label="Unfurling Options" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14228e43 ">Object Type and Preview Button</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14228e46 ">Display the record's object type and a preview button to open a
              window containing the record details. The window opens the viewer's
              permissions.</td>

            <td data-label="Preview" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14228e49 ">
              <div style="text-align:left;"><img style="width:200px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-slack-slack_apps-264-0-0-production-enus/1e1ed09c-1496-477f-8815-24f1d5eb1aa8/slack_apps/images/unfurl_view_obj_type.png" alt="Display the record's object type and a preview button to open a modal containing the record details."></div>
            </td>

          </tr>
          <tr class="">
            <td data-label="Unfurling Options" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14228e43 ">Data Viewable by Slack Default Render User</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14228e46 ">Display the record in the channel according to the permissions of
              the Default Render User.</td>

            <td data-label="Preview" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14228e49 ">
              <div style="text-align:left;"><img style="width:200px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-slack-slack_apps-264-0-0-production-enus/1e1ed09c-1496-477f-8815-24f1d5eb1aa8/slack_apps/images/unfurl_view_render_user.png" alt="Display the record in the channel."></div>
            </td>

          </tr>
          <tr class="">
            <td data-label="Unfurling Options" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14228e43 ">Name, Type, and Preview Button</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14228e46 ">Display the record’s object type, name, and a preview button to
              open a window containing the record details. The window opens the
              viewer’s permissions.</td>

            <td data-label="Preview" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14228e49 ">
              <div style="text-align:left;"><img style="width:200px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-slack-slack_apps-264-0-0-production-enus/1e1ed09c-1496-477f-8815-24f1d5eb1aa8/slack_apps/images/unfurl_view_name_type.png" alt="isplay the record’s object type, name, and a preview button to open a modal containing the record details."></div>
            </td>

          </tr>
          <tr class="">
            <td data-label="Unfurling Options" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14228e43 ">Data Viewable by User Sharing the Link</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14228e46 ">Display the record in the channel according to the permissions of
              the user posting the link.</td>

            <td data-label="Preview" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14228e49 ">
              <div style="text-align:left;"><img style="width:200px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-slack-slack_apps-264-0-0-production-enus/1e1ed09c-1496-477f-8815-24f1d5eb1aa8/slack_apps/images/unfurl_view_sharing.png" alt="Display the record in the channel according to the permissions of the user posting the link."></div>
            </td>

          </tr>
        </tbody>
      </table>

When setting up data sharing options in Salesforce Setup there are two unfurling options a Slack Record Layout applies to.

## Data Viewable by Slack Default Render User

![The Data Sharing Configuration Page displaying the Data Viewable by Slack Default Render User option.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-slack-slack_apps-264-0-0-production-enus/1e1ed09c-1496-477f-8815-24f1d5eb1aa8/slack_apps/images/unfurl_render_user.png)

## Data Viewable by User Sharing the Link

![The Data Sharing Configuration Page displaying the Data Viewable by User Sharing Link option.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-slack-slack_apps-264-0-0-production-enus/1e1ed09c-1496-477f-8815-24f1d5eb1aa8/slack_apps/images/unfurl_verify_data.png)

When either option is selected, unfurling initially looks for an Unfurling Slack Record Layout for the Object Type referenced by the shared link. If there isn’t a Slack Record Layout assigned to the user for that Object Type, then the object's Compact Layout is used to determine which fields to show in the link preview content.