---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e0f27a31442136bc73a0ce97992b218323d303e09fd038cb41ad8533e1198277
title: "Subagent: Billing Collections Management"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_agent_topic_billing_collections_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_agent_topic_billing_collections_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f3cb873c882f47fe1a3d756caaa63c18b9fffe179ad6eb6d7db4e3043ceb0448
description: Use Agentforce to help teams quickly assess and act on customer account health. The Billing Collections Management subagent provides an at-a-glance view of financial standing, highlighting high-risk invoices based on payment history, disputes, and outstanding balances, along with recommended next actions.
products:
  - Revenue Cloud
release: "264"
---
# Subagent: Billing Collections Management

Use Agentforce to help teams quickly assess and act on customer account health. The Billing Collections Management subagent provides an at-a-glance view of financial standing, highlighting high-risk invoices based on payment history, disputes, and outstanding balances, along with recommended next actions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Advanced license and the Revenue Cloud Billing license</a> with the Agentforce Employee Agent add-on.</td></tr></tbody></table>

## Subagent Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">API Name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">BillingCollections</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Included actions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_rev_get_account_billing_summary.htm&amp;language=en_US" target="_blank">Get Account Billing Summary</a></p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_rev_get_dunning_strategy.htm&amp;type=5&amp;language=en_US" target="_blank">Get Dunning Strategy</a></p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Billing Collections</p>
              <p>AND</p>
              <p>Recovery Specialist</p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ind.rev_agent_setup.htm&amp;language=en_US" target="_blank">Set Up Agentforce for Revenue
                  Cloud</a></p>
            </td>

          </tr>
        </tbody>
      </table>

## Examples of Utterances Classified to This Subagent

  
| User Sample Input | Action Engaged | Agent Response |
| --- | --- | --- |
| "What is the billing health summary for the Acme account?" | Get Account Billing Summary | The agent summarizes the outstanding balances, high-risk invoice counts, and historical payment trends. |
| "Give me a summary for high-risk invoices, late payment history, and open disputes for Acme account" | Get Account Billing Summary | The agent summarizes the account’s high-risk invoice counts, open disputes, and historical payment trends. |
| "What dunning strategy should I use for collection plan #CP-101?" | Get Dunning Strategy | The agent analyzes the collection plan along with prior customer communications, payment history, and open disputes to recommend the most effective dunning strategy to expedite payment recovery. |
| "Based on the high-risk score for this account, what is the recommended engagement strategy?" | Get Dunning Strategy | The agent evaluates the risk profile and suggests the most effective dunning orchestration to expedite payment recovery. |

#### See Also

- [Manage Collections for Accounts in Billing](https://help.salesforce.com/s/articleView?id=ind.billing_collections.htm&language=en_US)