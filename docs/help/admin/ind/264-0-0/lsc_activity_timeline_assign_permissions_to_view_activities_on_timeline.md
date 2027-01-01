---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 32577388c234fa9c655669bfbaa0cd075ffd5ead8bfcee9c83e7c51d3be76d20
title: Assign Permissions to View Activities on Timeline
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_activity_timeline_assign_permissions_to_view_activities_on_timeline.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_activity_timeline_assign_permissions_to_view_activities_on_timeline.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f573392b40ce4c2b1b09fbe40d067a033ea35238e46960d584573bd672929107
description: Give your users the permissions to view ‌activities that are outside their territory.
products:
  - Life Sciences
release: "264"
---
# Assign Permissions to View Activities on Timeline

Give your users the permissions to view ‌activities that are outside their territory.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d23145e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23145e66 ">To edit object permissions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23145e66 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, find and select **Profiles**.
2. Select the profile associated with your user, and click **Edit**.
3. Under Standard Object Permissions, provide View All Records access to Visits.
4. Save your changes.
5. Similarly, provide View All Records access to all these objects:
    1. Product Disbursements
    2. Provider Visits
    3. Provider Visit Product Detailings