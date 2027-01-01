---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2d95d890479aab269e693e42457916c1c56b7ecffcf0daf2c02c9e59cbaf3ddd
title: Remove Prospects from a Sales Engagement Cadence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/hvs_cadences_remove_targets.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.hvs_cadences_remove_targets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b81463dc991d18b7a7a5bd717855bfe07d229eb3990b05189a091e3210afbef8
description: If you no longer want to target a prospect or you want to add them to a different cadence, remove them from their current cadence. You can remove one or all prospects from a cadence.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Remove Prospects from a Sales Engagement Cadence

If you no longer want to target a prospect or you want to add them to a different cadence, remove them from their current cadence. You can remove one or all prospects from a cadence.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with <a href="https://www.salesforce.com/sales/engagement-platform/" target="_blank">Sales Engagement</a>, which is included with Sales in <strong>Performance</strong>, <strong>Einstein 1</strong>, and <strong>Unlimited</strong> Editions, and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions. Sales Engagement is also available for an extra cost in Service and Lightning Platform.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d25115e80">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25115e80 ">To remove prospects from a cadence:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25115e80 ">
              <p>Sales Engagement User or Sales Engagement User Included</p>
              <p>OR</p>
              <p>Sales Engagement Cadence Creator Included</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Modify All Data</p>
            </td>

          </tr>
        </tbody>
      </table>

Except for users with Modify All Data permission, you must be one of the following to remove a target from a cadence:

- The target assignee
- The owner of the target lead, contact, or person account record
- The creator of the cadence

Guest users can't remove targets from cadences.

To remove a single prospect from their assigned cadence:

1. Go to the lead, contact, or person account detail page of the prospect you want to remove.
2. From the Actions menu, choose **Remove From Cadence**.
3. Choose a disposition for the target. The disposition indicates the result of the cadence for that target.
4. For cadences used to nurture opportunities, you can add or update a related opportunity for the target.

To remove all prospects from a cadence, from the cadence detail page, go to the Cadence Targets related list. Then click **Remove up to 200 Targets** until all prospects are removed.

To remove prospects from a list view, select up to 200 records and click **Remove from Cadence**.

To remove prospects from a cadence from a report, adjust the report filters until only the records you wish to remove are shown. Then click **Remove from Cadence**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note You can remove up to 200 prospects from a cadence at once.