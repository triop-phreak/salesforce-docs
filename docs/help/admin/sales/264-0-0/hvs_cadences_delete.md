---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0f2ac8d84964c97045c978133e688b1b81c118ffc91c1bb8f15dd049f557632b
title: Delete a Sales Engagement Cadence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/hvs_cadences_delete.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.hvs_cadences_delete.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eed4ec25d9433165c1847dbd2ae5f4808a05fc2b6be34ac81532fb016a70fe47
description: When you’re finished using a cadence and its data, you can delete it. However, after you delete a cadence, you can’t report on it. To continue reporting on a cadence you don’t use, deactivate it rather than deleting it. Before deleting a cadence, you must remove all existing targets.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Delete a Sales Engagement Cadence

When you’re finished using a cadence and its data, you can delete it. However, after you delete a cadence, you can’t report on it. To continue reporting on a cadence you don’t use, deactivate it rather than deleting it. Before deleting a cadence, you must remove all existing targets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with <a href="https://www.salesforce.com/sales/engagement-platform/" target="_blank">Sales Engagement</a>, which is included with Sales in <strong>Performance</strong>, <strong>Einstein 1</strong>, and <strong>Unlimited</strong> Editions, and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions. Sales Engagement is also available for an extra cost in Service and Lightning Platform.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d80902e80">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d80902e80 ">To delete a cadence:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d80902e80 ">
              <p>Sales Engagement Cadence Creator</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Sales Engagement Cadence Creator
                Included</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Remove all targets from the cadence.
2. On the Cadences page, select the cadence you want to delete, and then choose **Delete** from the Actions menu.

#### See Also

- [Remove Prospects from a Sales Engagement Cadence](https://help.salesforce.com/s/articleView?id=sales.hvs_cadences_remove_targets.htm&release=264.0.0&type=5 "If you no longer want to target a prospect or you want to add them to a different cadence, remove them from their current cadence. You can remove one or all prospects from a cadence.")