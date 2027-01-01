---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 321a9b459511bf5ed8f6b5cbffd42501c291369d6df4bd3026d6ed58cb879561
title: Assign Prospects to a Different Sales Rep
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/hvs_cadences_change_target_assignee.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.hvs_cadences_change_target_assignee.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 44998eb63f6089761f377e81d2cb5758614a2451244377dcb41759993f75f974
description: If you want to reassign in-progress cadence targets to a different rep, update the target assignee without removing the target from the cadence.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Assign Prospects to a Different Sales Rep

If you want to reassign in-progress cadence targets to a different rep, update the target assignee without removing the target from the cadence.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with <a href="https://www.salesforce.com/sales/engagement-platform/" target="_blank">Sales Engagement</a>, which is included with Sales in <strong>Performance</strong>, <strong>Einstein 1</strong>, and <strong>Unlimited</strong> Editions, and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions. Sales Engagement is also available for an extra cost in Service and Lightning Platform.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d39378e80">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39378e80 ">To change a target assignee:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d39378e80 ">
              <p>Sales Engagement User or Sales Engagement User Included</p>
              <p>OR</p>
              <p>Sales Engagement Cadence Creator Included</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Modify All Data</p>
            </td>

          </tr>
        </tbody>
      </table>

To change target assignees, your Salesforce admin must turn on **Change Cadence Target Assignees** in Sales Engagement Setup.

1. From the Work Queue or the prospect’s lead, contact, or person account detail page, choose **Change Target Assignee** from the Actions menu.
2. Choose another Sales Engagement user with access to the cadence.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note Changing the target assignee resets the due date for the current cadence step. Changing the assignee also cancels scheduled emails created by the previous assignee. To see this change in the Cadence Steps component, refresh the target’s detail page.