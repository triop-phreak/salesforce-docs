---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d2caf4bae8e252fff9e8fdf59af13547009c1e69a1501eba63c67925860c9e30
title: Export Workload Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/workforce_engagement_workload_history_export.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.workforce_engagement_workload_history_export.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b0abb573a43bd7537c751c56c949e7b2b9d18cebbd93bd99ca9dc8e0eac1aa5a
description: Export workload data as a CSV file.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Export Workload Data

Export workload data as a CSV file.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.workforce_engagement_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the Salesforce user interfaces, editions, and add-ons that support Workforce Management and Quality Management">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d127903e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d127903e60 ">To view, create, edit, and delete a workload:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d127903e60 ">Workforce Engagement Analyst AND Workforce Engagement Planner</td>

          </tr>
        </tbody>
      </table>

Before exporting, you can use the Queues or Skill Groups filter, depending on the routing method used to create the workload, and the Service Channel filter to limit the workload data included in the export.

Your export can't exceed 40,000 records. If your export reaches this limit, filter your data further, and try the export again.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_note.png)

Note Workload data is exported at the hourly aggregation level. Monthly is available only as a visualization option in the dashboard and does not affect the exported data.

1. From the App Launcher, open **Workloads**.
2. Open the workload that you want to export.
3. Click **Export**.
4. Click **Export** to confirm.

The CSV file downloads to your default downloads folder.