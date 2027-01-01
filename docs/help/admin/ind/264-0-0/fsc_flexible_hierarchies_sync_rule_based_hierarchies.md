---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8fde46e797d02f0ac4801ec30fcc6f7a289eb6ddf557d5314e1522ea98498c30
title: Update Rule-Based Hierarchies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_flexible_hierarchies_sync_rule_based_hierarchies.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_sync_rule_based_hierarchies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 303a57cba3f9f59d373cfc7813e1cfcd78cd53db09b6f1662af664242adc0a7f
description: A rule-based hierarchy's nodes and relationships aren't manually editable. To keep the hierarchy current with changes in your source data, re-run its rules by syncing the hierarchy.
products:
  - Financial Services
release: "264"
---
# Update Rule-Based Hierarchies

A rule-based hierarchy's nodes and relationships aren't manually editable. To keep the hierarchy current with changes in your source data, re-run its rules by syncing the hierarchy.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d177442e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d177442e68 ">To sync rule-based flexible hierarchies:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d177442e68 ">
              <p>Manage Rule-Based Flexible Hierarchies</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Flexible Hierarchies</p>
            </td>

          </tr>
        </tbody>
      </table>

When you sync, Salesforce re-runs the active rules for the hierarchy type against the hierarchy's root record and compares the results with the hierarchy's current nodes and relationships. Salesforce then adds nodes and relationships for records that now match the rules and removes the ones that no longer match.

Syncing requires the Manage Rule-Based Flexible Hierarchies permission, which is included in the Flexible Hierarchy Admin and Flexible Hierarchy Manager permission sets. To change the rules themselves, you need the Configure Flexible Hierarchies permission.

1. Open the flexible hierarchy record that you created with rules.
2. Click **Sync Rules**.
3. Confirm the sync.
    
    Salesforce re-runs the rules for the hierarchy and adds it to a sync queue. The sync can take some time to complete.

Salesforce validates the hierarchy automatically after the sync completes.