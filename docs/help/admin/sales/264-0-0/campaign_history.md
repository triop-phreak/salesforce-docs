---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0278a3c2c05dcca22265f950c11f859b6c157fd9a62bddea93aa0a7e9af18bbd
title: Track Campaign Field History
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/campaign_history.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.campaign_history.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 56001531f3affa0fb36ad6fb152e14a03972b2e661bc2a01ba33715dbe2e6d0b
description: You can track the changes made to selected fields on the campaign. Each time a user modifies a tracked field, the date, time, user, and changes appear in the related list.
products:
  - Sales Cloud
release: "264"
---
# Track Campaign Field History

You can track the changes made to selected fields on the campaign. Each time a user modifies a tracked field, the date, time, user, and changes appear in the related list.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d53623e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d53623e75 ">To view campaigns:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d53623e75 ">Read on campaigns</td>

          </tr>
        </tbody>
      </table>

1. From the object management settings for campaigns, go to **Fields & Relationships**.
2. Click **Set Tracking History**.
3. Select **Enable Campaign Field History**.
4. Select the fields that you want to monitor, and save your work.
5. Go to Page Layouts for the campaign object, and add the Campaign Field History related list.