---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2aa63f4b7d6df87c487012d10ccb6bceec5ab7289bc6570eca87a22af76aaec3
title: Move a Report or Dashboard Between Folders in Salesforce Classic
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/analytics_move_items.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.analytics_move_items.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f0ea354fcd76be09bb8820fbd611ced030113cf7a5b1df6a8fdd3bc487ab4c70
description: It’s a good practice to keep reports and dashboards organized in folders that reflect their function and audience. You can drag reports and dashboards from one folder to another.
products:
  - Cross Cloud
release: "264"
---
# Move a Report or Dashboard Between Folders in Salesforce Classic

It’s a good practice to keep reports and dashboards organized in folders that reflect their function and audience. You can drag reports and dashboards from one folder to another.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enhanced Folder Sharing</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d47530e85">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d47530e85 ">To move reports:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d47530e85 ">
              <dl>

                <dt style="font-weight:bold;padding-top:.25rem;">Enhanced Folder Sharing</dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Edit My Reports</dd>

              </dl>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_note.png)

Note You need edit access to folders before moving items between them. Moving items using drag-and-drop isn’t supported in accessibility mode.

Move a report or dashboard between folders by dragging them from the list view to a report or dashboard folder on the Folders pane.

1. On the Reports tab list view, click and hold an item.
2. Drag the item to its destination folder in the Folders pane.
    
    As you drag an item across a folder, a green check mark indicates that the item can be moved into the selected folder. ![A move not allowed icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/reports_tab_dropdisabled.png) means that the item can’t be moved into the selected folder.
    
    Keep the following in mind when moving items.
    
    - Drag one item at a time.
    - You can’t move items from installed AppExchange packages or standard report folders into other folders.
    - Move reports into report folders and dashboards into dashboard folders.