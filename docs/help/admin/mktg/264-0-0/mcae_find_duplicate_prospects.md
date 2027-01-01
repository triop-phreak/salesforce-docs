---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f2d0c56db5d165a9d7957ef57063928618f76660c620fc899043fccd52d01968
title: Find Duplicate Prospects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcae_find_duplicate_prospects.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcae_find_duplicate_prospects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2a22779d73deea485d16828895d794fb8ae2e4d913b92775be9007d8ec0663e0
description: Keep your Account Engagement business unit’s data clean and accurate by merging duplicate prospect records in Optimizer.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Find Duplicate Prospects

Keep your Account Engagement business unit’s data clean and accurate by merging duplicate prospect records in Optimizer.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All <span>Account Engagement</span> editions that allow multiple prospects with the same email address</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d22341e60">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22341e60 ">To find duplicate prospect records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22341e60 "><span>Account Engagement Administrator role</span> or a
              custom <span>Account Engagement</span> role with these user permissions: View
              Optimizer, Prospect &gt; View prospects not assigned to self</td>

          </tr>
        </tbody>
      </table>

1. Open Optimizer.
    1. In Account Engagement, select **Admin** and then select **Optimizer**.
    2. In the Lightning app, select **Account Engagement Settings** and then select **Optimizer**.
2. Under Maintenance Resources, click **Review Duplicate Prospects**.
3. Use the action menu to review prospects in your business unit or in the Recycle Bin. On the Duplicate Prospects page, click ![gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/pardot/images/pardot_settings_icon.png) next to the prospect email address, and then select either **Review Prospects** or **Review Prospects In Recycle Bin**.
4. If you have multiple prospects with the same email address, select and merge them using table actions.

#### See Also

- [Merge Prospects](https://help.salesforce.com/s/articleView?id=mktg.pardot_merge_prospect.htm&release=264.0.0&type=5 "Duplicate prospects sometimes end up in your database. You can merge up to three prospects at once and select one to be the primary. When merged, the activities of the merged prospects are aggregated, and Account Engagement recalculates the primary prospect’s score. Non-primary prospects are permanently deleted and don’t go to the recycle bin.")