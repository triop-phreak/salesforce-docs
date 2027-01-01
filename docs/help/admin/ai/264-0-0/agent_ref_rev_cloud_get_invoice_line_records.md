---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7d5b03e4d5c65dd2f6fb12c13cf8485eb15b502635eea6c5b31a8de22891de98
title: Revenue | Get Invoice Line Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_ref_rev_cloud_get_invoice_line_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_ref_rev_cloud_get_invoice_line_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7f90d61727af65d0d2524f5910ffa01a35b38e6fe03ec6e342a8a1f4d0182fbb
description: Finds specific invoice lines based on the user's request.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Revenue | Get Invoice Line Records

Finds specific invoice lines based on the user's request.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;language=en_US&amp;type=5#revenue_licenses_areas_and_features__billing_features_by_license" target="_blank">the Revenue Cloud Billing license</a> with the Agentforce Employee Agent add-on. When accessed through Experience Cloud, it also requires the Agentforce Service Agent add-on. Contact your Salesforce account executive for more information.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d50319e71">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50319e74">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d50319e71 d50319e74 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent
              Actions</a>.</td>

        </tr>
      </tbody>
    </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">InvoiceLineExplanation</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Flow</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action</td><td class="slds-cell-wrap" style="vertical-align:top;">Get Invoice Line Records</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.rev_agent_setup.htm&amp;language=en_US" target="_blank">Setup Agentforce for Revenue</a></td></tr></tbody></table>

## Summary

The Get Invoice Line Records agent action works in the background to identify the correct record before passing it to the ExplainInvoiceLine action for a detailed breakdown. The action identifies the relevant invoice automatically if you're on an invoice page, or it asks for an invoice document number if needed. If multiple invoice lines match your request, the action presents them as a list for you to choose from.