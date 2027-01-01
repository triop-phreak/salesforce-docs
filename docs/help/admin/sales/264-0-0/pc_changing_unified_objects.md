---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 46279ceb704604002fb90aaf90d6a0d716493874210c5e2eb0e56cfc76bb146e
title: Modify the Unified Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/pc_changing_unified_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.pc_changing_unified_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 183fce0518e69235e1b777dfcaaf33b900f93b6e0070bd0e1a8a61579ae71fe7
description: If you want to change the calculations in Prospecting Center, modify the selected Unified Individual and Unified Account objects.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Modify the Unified Objects

If you want to change the calculations in Prospecting Center, modify the selected Unified Individual and Unified Account objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Engagement, which is included with Sales in <strong>Performance</strong>, <strong>Unlimited</strong> Editions, <strong>Agentforce 1 Edition</strong>, and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions. Sales Engagement is also available for an extra cost in Service and Lightning Platform.</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important Prospecting Center is scheduled for retirement in all Salesforce orgs as of April, 2026. For existing customers, Prospecting Center remains available till April 2027.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d137628e80">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d137628e80 ">To enable users to access the Prospecting Center app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d137628e80 ">Prospecting Center User </td>

          </tr>
        </tbody>
      </table>

1. Go to the Prospecting Center setup page.
2. Turn off Prospecting Center.
3. Delete Account Scoring related Copy Field Enrichments (CFEs).
4. Delete Account Scoring related Calculated Insights (CIs) in this order:
    
    1. Account Score
    2. Account Engagement, Fit, and Intent Scores
    3. Lead and Contact Engagement Scores
    4. Individual Engagement Scores
5. From Setup, in the Quick Find box, enter Scoring Models, and then select **Scoring Models** (formerly Scoring Rules).
6. Delete the Scoring Ruleset.
7. Go to the Prospecting Center setup page, and modify your Unified Account and Unified Individual Objects.
8. Turn on Prospecting Center.