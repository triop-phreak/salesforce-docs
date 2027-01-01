---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a9741a6952c7247e1eac6ee12a28f81228490f77c7933a132af51ea3a001149a
title: Track and Restore Alignment History
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/territory_planning_history_snapshots.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.territory_planning_history_snapshots.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7422d72f7d966c34886fe8385058d7d5c0185488b166e99c27bf771d947dbd1a
description: Help your sales team follow changes to alignments in Territory Planning, and protect your hard work from accidental data changes. Create a snapshot of an alignment’s current territory model and unit assignments, and review a history of changes that other users have made. A snapshot provides a checkpoint or backup when you make significant changes to an alignment. You can restore the alignment to its configuration at the time of the snapshot. For example, if you take a snapshot and then delete a territory, restoring the snapshot also restores the territory.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Track and Restore Alignment History

Help your sales team follow changes to alignments in Territory Planning, and protect your hard work from accidental data changes. Create a snapshot of an alignment’s current territory model and unit assignments, and review a history of changes that other users have made. A snapshot provides a checkpoint or backup when you make significant changes to an alignment. You can restore the alignment to its configuration at the time of the snapshot. For example, if you take a snapshot and then delete a territory, restoring the snapshot also restores the territory.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=sales.territory_planning_api_access.htm&amp;type=5&amp;language=en_US" target="_blank">Web Services API enabled</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d11385e77">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11385e77 ">To create and restore snapshots:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11385e77 ">
              <p>Sales Planning Ops Analyst permission set</p>
              <p>AND</p>
              <p>Query for Datapipelines User for Sales Planning permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">SF Maps Territory Planning for Sales Planning permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

First, review these important considerations for snapshots.

- Snapshots apply to the alignment level.
- After you create a snapshot, it remains available for restoration for 90 days.
- Only users with access to the alignment can create or restore a snapshot. Users with access to the area, but not the alignment, can’t create or restore snapshots.
- Before you restore a snapshot, consider taking a new snapshot. You can’t undo a snapshot’s restoration.
- You can’t restore snapshots from the Home page.
- Snapshots can’t be restored if the boundary layer has been removed from the alignment.
- Snapshots can’t be restored for alignments where missing units have been discarded from the alignment.

Create snapshots, restore snapshots, and view other historical activity on the alignment from the History tab.

![The History tab on an alignment, showing the options to take and restore a snapshot](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/territory_planning_history.png)

1. With an alignment open in Territory Planning, click the **History** tab (1).
2. Click **Take Snapshot** (2)
3. Enter a name and description, which is visible for the snapshot on the History tab, and save your changes.
4. To restore a snapshot later, click the arrow icon (3) on the snapshot on the History tab.

The History tab on an alignment tracks these changes that your sales team makes to the alignment. You can filter by different types of activity, but you can’t turn off or search history.

- Creating or deleting a territory
- Optimizing the alignment
- Estimating travel time
- Planning scenarios
- Publishing the alignment
- Changes in ownership
- Changes in sharing
- Cloning the alignment to or from
- Importing the alignment from a .csv file
- Creating, editing, or deleting a calculated attribute
- Restoring a snapshot
- Creating, editing, deleting, or running assignment rules
- Approval changes
- Locking and unlocking units