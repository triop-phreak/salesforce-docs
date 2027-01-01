---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6b645ee44cfdd91516ae5776e379e089c97ea384089d9a53913c2a3c9e854ab2
title: Track Salesforce Maps Schedule Usage
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/salesforce_maps_setup_schedule_track_usage.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_setup_schedule_track_usage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8c46f278c26ec3090cb1250268dff71db3aef78cc5afad5bf9c88e774e5e7ef4
description: Identify which events originated from Maps Schedule and report on adoption over time by adding a custom checkbox field on the Activity object.
products:
  - Sales Cloud
  - Salesforce Maps
release: "264"
---
# Track Salesforce Maps Schedule Usage

Identify which events originated from Maps Schedule and report on adoption over time by adding a custom checkbox field on the Activity object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Lightning Experience</strong> and <strong>Salesforce Classic</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d17897e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17897e74 ">To customize the Activity object:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17897e74 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Object Manager, and then select **Object Manager**.
2. Open the Activity object and create a Checkbox field (for example, name it Created from Maps Schedule).
3. Configure the checkbox to be selected automatically when Maps Schedule creates an event.
4. In Salesforce Maps, open **Routes & Schedule** settings, and set the tracking field to the checkbox field that you created. Maps then selects that checkbox on each event it creates.
5. Create a report on the Activity object that includes the checkbox field to see which events originated from Schedule and track adoption over time.