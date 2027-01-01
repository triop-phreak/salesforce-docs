---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c3058e79707ae3b04391427bb17a550016eb3d2bdcd27aaa21d0d709ca6c8133
title: Exclude Events from Salesforce Maps Schedule
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/salesforce_maps_setup_schedule_configure_event_exclude.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_setup_schedule_configure_event_exclude.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4c32e5ead6850bd6b709b78ca834260b3f7c9ceca8d35ad2ca967478c27c1647
description: To keep private or all-day events out of Maps Schedule, add an option to the Activity object to exclude an event.
products:
  - Sales Cloud
  - Salesforce Maps
release: "264"
---
# Exclude Events from Salesforce Maps Schedule

To keep private or all-day events out of Maps Schedule, add an option to the Activity object to exclude an event.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Lightning Experience</strong> and <strong>Salesforce Classic</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d6758e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6758e74 ">To customize the Activity object:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6758e74 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Object Manager, and then select **Object Manager**.
2. Open the Activity object and create a Checkbox field (for example, name it Exclude from Maps Schedule).
3. In Salesforce Maps, open **Routes & Schedule** settings, and set the exclusion field to the checkbox field that you created.
4. Save. Now, whenever an event has that checkbox selected, Maps Schedule excludes it. Users or automation select the checkbox on the events to hide from Maps Schedule.