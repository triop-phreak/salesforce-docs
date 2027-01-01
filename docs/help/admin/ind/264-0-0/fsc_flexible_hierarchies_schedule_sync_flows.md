---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b3a6f5482f070b9994f003766110062579824dd294d47d83db31ea8672ba3ebb
title: Use Schedule-Triggered Flows to Keep Rule-Based Flexible Hierarchies in Sync
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_flexible_hierarchies_schedule_sync_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_schedule_sync_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8ba1ef787203c53dcdcff9daed385a2c2590e138cf6dfc5d8c7325b56dd75b94
description: Schedule the Check Flexible Hierarchy Sync Status and Re-Run Out-of-Sync Flexible Hierarchies flows to keep rule-based flexible hierarchies current without manually checking their sync status. The first flow identifies rule-based flexible hierarchies and updates their sync status. The second flow identifies out-of-sync hierarchies and reruns their rules.
products:
  - Financial Services
release: "264"
---
# Use Schedule-Triggered Flows to Keep Rule-Based Flexible Hierarchies in Sync

Schedule the Check Flexible Hierarchy Sync Status and Re-Run Out-of-Sync Flexible Hierarchies flows to keep rule-based flexible hierarchies current without manually checking their sync status. The first flow identifies rule-based flexible hierarchies and updates their sync status. The second flow identifies out-of-sync hierarchies and reruns their rules.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Unlimited</strong> and <strong>Agentforce</strong> Editions</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d50788e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d50788e68 ">To schedule flows that sync rule-based flexible hierarchies:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d50788e68 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Flexible Hierarchy Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you schedule the flows, [configure and activate rules](https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_configure_rules.htm&release=264.0.0&type=5 "Define how Salesforce selects and organizes records in a flexible hierarchy based on object field values. Reuse the rules to create and update hierarchies as your data changes.") for your hierarchy types, and create rule-based hierarchies.

Two prebuilt schedule-triggered flows keep rule-based flexible hierarchies current as your data changes.

- The **Check Flexible Hierarchy Sync Status** flow identifies rule-based flexible hierarchies and uses the **Update Flexible Hierarchy Sync Status** action to mark the hierarchies that require a sync.
- The **Re-Run Out-of-Sync Flexible Hierarchies** flow uses the **Re-Run Flexible Hierarchies** invocable action to rerun the rules for those hierarchies.

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Clone the **Check Flexible Hierarchy Sync Status** flow, which contains the **Get Rule-Based Flexible Hierarchies** element, and the **Re-Run Out-of-Sync Flexible Hierarchies** flow.
3. Schedule and activate each cloned flow.
    
    Schedule the Re-Run Out-of-Sync Flexible Hierarchies flow after the Check Flexible Hierarchy Sync Status flow completes. The re-run flow updates only the hierarchies that the check flow marked as out of sync.

To update a single hierarchy on demand, [sync it manually](https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_sync_rule_based_hierarchies.htm&release=264.0.0&type=5 "A rule-based hierarchy's nodes and relationships aren't manually editable. To keep the hierarchy current with changes in your source data, re-run its rules by syncing the hierarchy.").