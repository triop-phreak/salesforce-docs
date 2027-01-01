---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 629cb3197899e2c99c0c46d365cbb530dbf36ced814f287d425dc3f4d246b8b3
title: B2B Commerce | Get Account Revenue Trend
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/copilot_actions_ref_b2bcomm_getaccountrevenuetrend.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_b2bcomm_getaccountrevenuetrend.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3fa8e88db3290e3751696f50e3832f98dd5cc5a64256a7b1dff7e8f01d766f68
description: Identifies accounts with declining year-over-year revenue for a specific store. Use this action to monitor account health and proactively reach out to at-risk customers by tracking revenue trends, order frequency, and average order value, helping you protect revenue and strengthen customer relationships before accounts churn. This action requires Salesforce Data Cloud.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# B2B Commerce | Get Account Revenue Trend

Identifies accounts with declining year-over-year revenue for a specific store. Use this action to monitor account health and proactively reach out to at-risk customers by tracking revenue trends, order frequency, and average order value, helping you protect revenue and strengthen customer relationships before accounts churn. This action requires Salesforce Data Cloud.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Foundations, or <strong>Agentforce 1</strong> or <strong>Einstein 1</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d19140e77">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19140e80">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d19140e77 d19140e80 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent
              Actions</a>.</td>

        </tr>
      </tbody>
    </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">GetAccountRevenueTrend</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Standard Action</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_agent_merchant.htm&amp;language=en_US" target="_blank">Agentforce Skills for Merchandising for Commerce</a></td></tr></tbody></table>

#### See Also

- [Agentforce Merchandising for B2B Stores](https://help.salesforce.com/s/articleView?id=commerce.comm_agent_merchant.htm&language=en_US)
- [Agentforce for B2B Commerce](https://help.salesforce.com/s/articleView?id=commerce.comm_agent.htm&language=en_US)