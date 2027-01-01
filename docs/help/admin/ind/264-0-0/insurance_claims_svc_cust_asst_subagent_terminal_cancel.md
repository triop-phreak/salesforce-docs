---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d8f9d00b1710f54c05c7eabf388f5d18daf8245873905e33eff51f8c4853f777
title: "Subagent: Terminal Cancel"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_claims_svc_cust_asst_subagent_terminal_cancel.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_claims_svc_cust_asst_subagent_terminal_cancel.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bea27f1fe0fc323eba2e3715359fa9283a20a30c0592c8715fe0a46d760c1af3
description: Handles a policyholder who abandons a claim filing halfway through and creates a case to track the interaction.
products:
  - Financial Services
release: "264"
---
# Subagent: Terminal Cancel

Handles a policyholder who abandons a claim filing halfway through and creates a case to track the interaction.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <span>Financial Services Cloud</span> and Agentforce for Financial Services add-on, or included in Agentforce 1 Financial Services Edition.</td></tr></tbody></table>

## Subagent Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:66.66666666666666%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">API Name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><code>TerminalCancel</code></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Included Agent Actions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_create_case.htm&amp;type=5&amp;language=en_US" target="_blank">Create Case</a></p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claims_svc_cust_asst_setup.htm&amp;release=264.0.0&amp;type=5" title="Use the Claims Service Customer Assistance template to create an agent that files a claim for a policyholder.">Set Up Claims Service Customer Assistance Agent</a></td>

          </tr>
        </tbody>
      </table>