---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8e5b85a2ccfbc1101ba5fa4a07a03c2918b3126166c20bfd4b26bb52db9a9374
title: Revenue | Explain Invoice Line
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_ref_rev_cloud_explain_invoice_lines.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_ref_rev_cloud_explain_invoice_lines.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8b675b49c4b7d845bc758270316f6c995e2ba1ac39651368fcd920c9fe61881b
description: Provides a detailed, easy-to-understand explanation of a specific invoice line, including the purpose of the charge, the billing reason, and the calculation method.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Revenue | Explain Invoice Line

Provides a detailed, easy-to-understand explanation of a specific invoice line, including the purpose of the charge, the billing reason, and the calculation method.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;language=en_US&amp;type=5#revenue_licenses_areas_and_features__billing_features_by_license" target="_blank">the Revenue Cloud Billing license</a> with the Agentforce Employee Agent add-on. When accessed through Experience Cloud, it also requires the Agentforce Service Agent add-on. Contact your Salesforce account executive for more information.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d148355e71">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d148355e74">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d148355e71 d148355e74 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent
              Actions</a>.</td>

        </tr>
      </tbody>
    </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">InvoiceLineExplanation</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Prompt Template</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action</td><td class="slds-cell-wrap" style="vertical-align:top;">Explain Invoice Line</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.rev_agent_setup.htm&amp;language=en_US" target="_blank">Setup Agentforce for Revenue</a></td></tr></tbody></table>

## Summary

The Explain Invoice Line action provides a detailed, easy-to-understand explanation for a specific invoice line. Use this action to get a breakdown of any charge; understand its calculation with clear categorization for recurring, one-time, or usage-based items; and view a complete breakdown that includes hidden components, such as proration, credits, and taxes.