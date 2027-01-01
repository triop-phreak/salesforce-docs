---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1e3d209ad5b535a336de8464b5336dbc1f579a1411e3fb1cdcba9edaf2502eb4
title: Create Identity Resolution Rules for Prospecting Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/pc_create_identity_resolutions.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.pc_create_identity_resolutions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0d7bcd06cabad9460ed35ba3775d9ebf2777a24c54cd528138eb93c3ce03fde5
description: Identity Resolution uses matching and reconciliation rules to link data from multiple sources about people or accounts into unified profiles for segmentation, insights, and reporting. In Prospecting Center, Identity Resolutions unify data that’s coming in from Data 360 into the Prospecting Center, so your Sales reps don’t waste their time evaluating duplicate records.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Create Identity Resolution Rules for Prospecting Center

Identity Resolution uses matching and reconciliation rules to link data from multiple sources about people or accounts into unified profiles for segmentation, insights, and reporting. In Prospecting Center, Identity Resolutions unify data that’s coming in from Data 360 into the Prospecting Center, so your Sales reps don’t waste their time evaluating duplicate records.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d58173e81">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d58173e81 ">To create identity resolution rulesets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d58173e81 ">
              <ul>
                <li>Data Cloud Admin OR</li>

                <li>Data Cloud for Marketing Admin OR</li>

                <li>Data Cloud for Marketing Data Aware Specialist</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. In the Salesforce Data Cloud app, click the **Identity Resolution** tab. Click **New**.
2. For Data Space, select **Default**.
3. For Primary Data Model Object, select **Individual**, **Account**, or **Leads**. Click **Next**.
4. Enter a name for the rule. Click **Save**.
5. On the new Identity Resolution object home, under Ruleset Properties, click **Configure** next to Match Rules.
6. To unify profiles coming from different data sources, click **Add Match Rule**. Select the default match rule, for example, Fuzzy Name and Normalized Email.
7. Click **Next** | **Next** | **Save**.
8. Click **Run Ruleset** for Data 360 to build the unified profiles records. This process can take a few minutes. An entity can have up to two published rulesets in a data space.

After you complete this step, your Identity Resolution ruleset mirrors this image. You see a Resolution Summary on the right-side panel denoting the total number of unified individual profiles created, based on your match and reconciliation rules.

![Identity resolutions in Data 360](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/high_velocity_sales/pc_identity_resolution.png)