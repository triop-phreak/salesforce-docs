---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dccf36881bc3ee44797099683b1c1ca52ac6bfc4f69d0595552e9ec19e0e4ead
title: Enable Score History Tracking
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_unified_health_scoring_enable_field_history.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_unified_health_scoring_enable_field_history.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2199e662076370618e7ed7a5136d4d83d32647f8f6fe94e104c7b1753bd1eda3
description: To support tracking score history, enable history tracking for the Score and Date field in Health Score. The Score Details for Unified Health Scoring component can’t plot the score change over time graph without tracking score history.
products:
  - Health
release: "264"
---
# Enable Score History Tracking

To support tracking score history, enable history tracking for the Score and Date field in Health Score. The Score Details for Unified Health Scoring component can’t plot the score change over time graph without tracking score history.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d236420e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d236420e60 ">To enable history tracking:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d236420e60 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From the Object Manager, enter Health Score in the Quick Find box, and then select **Health Score**.
2. Click **Fields & Relationships**.
3. Click **Set History Tracking**.
4. Select **Score and Date** and save your changes.