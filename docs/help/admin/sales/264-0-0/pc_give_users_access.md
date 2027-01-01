---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f4bc50193977c804567beb4d43b35519b23ff0dfb36721d35038f032ae3cc438
title: Give Users Access to Prospecting Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/pc_give_users_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.pc_give_users_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2ea9e91b5adc32bf532211cdb6bfc75f398c6744cb316e1cee24197e4c62e722
description: For sales reps to access the Prospecting Center app, assign the necessary user permissions and enable the Prospecting Center user app permissions.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Give Users Access to Prospecting Center

For sales reps to access the Prospecting Center app, assign the necessary user permissions and enable the Prospecting Center user app permissions.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d163104e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d163104e78 ">To enable users to access the Prospecting Center app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d163104e78 ">Prospecting Center User </td>

          </tr>
        </tbody>
      </table>

1. Go to permission sets.
2. Clone any one of the permission sets.
    
    For example, you can clone Sales Engagement Cadence Creator, Quick Cadence Creator, or Sales Engagement User permission sets.
3. In the new permission set, enable the Prospecting Center User app permission.
4. Assign this new permission set so that the user can view the Prospecting Center App.

[Find Your Next Customer With Prospecting Center](https://help.salesforce.com/s/articleView?id=sales.pc_find_your_next_customer.htm&release=264.0.0&type=5 "Get an all-in-one view of your accounts and their scores, with multiple ways to find your next prospects, depending on how you want them to be categorized. You can prioritize them based on either segments or scores. You can see scores for all accounts or dive into each account for more details.")