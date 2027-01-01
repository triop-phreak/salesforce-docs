---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7e7901d4f71c0334a813317fa031230db99c7c14ff99dfbfe5a68b298e56fcf6
title: Merge Prospects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_merge_prospect.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_merge_prospect.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e3f0dab4f8e2468b4ad9d067c7fdb9617a149916f23c47748f4f1a9e0d48a6be
description: Duplicate prospects sometimes end up in your database. You can merge up to three prospects at once and select one to be the primary. When merged, the activities of the merged prospects are aggregated, and Account Engagement recalculates the primary prospect’s score. Non-primary prospects are permanently deleted and don’t go to the recycle bin.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Merge Prospects

Duplicate prospects sometimes end up in your database. You can merge up to three prospects at once and select one to be the primary. When merged, the activities of the merged prospects are aggregated, and Account Engagement recalculates the primary prospect’s score. Non-primary prospects are permanently deleted and don’t go to the recycle bin.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d28872e59">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28872e59 ">To merge prospects not assigned to yourself:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28872e59 ">
              <span>Account Engagement Administrator,
                Marketing, or Sales Manager role</span>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28872e59 ">To merge prospects assigned to yourself:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28872e59 ">
              <span>Account Engagement Sales role or higher</span>
            </td>

          </tr>
        </tbody>
      </table>

1. Open the Prospects page.
2. Select the prospects you want to merge (1).
3. From the dropdown, select **Merge** (2), and click **Go** (3).
    
    ![The prospect screen and dropdown](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/pardot/images/pardot_merge_prospects_in_list.png)
4. Select a primary prospect by choosing an email field.
5. Select field values for the primary prospect.
6. Merge the prospects.