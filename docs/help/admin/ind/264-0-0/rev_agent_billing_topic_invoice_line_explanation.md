---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5d9e9cc0c2e99f436ecad4df1d978b611406d1a20c7dd1aa2442959821f80970
title: "Subagent: Invoice Line Explanation"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_agent_billing_topic_invoice_line_explanation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_agent_billing_topic_invoice_line_explanation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 403f9219d5e6d08356e9b957eddfc8314eec8a486ccdbffba9bb0a1df3796584
description: Help users understand their invoice lines by providing detailed explanations of each charge, including the reasons and calculation methods.
products:
  - Revenue Cloud
release: "264"
---
# Subagent: Invoice Line Explanation

Help users understand their invoice lines by providing detailed explanations of each charge, including the reasons and calculation methods.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Advanced license and the Revenue Cloud Billing license</a> with the Agentforce Employee Agent add-on.</td></tr></tbody></table>

## Topic Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">API Name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">InvoiceLineExplanation</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Included Agent Actions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_rev_cloud_get_invoice_line_records.htm&amp;language=en_US" target="_blank">Get Invoice Line Records</a></p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_rev_cloud_explain_invoice_lines.htm&amp;language=en_US" target="_blank">Explain Invoice Line</a></p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.rev_agent_setup.htm&amp;type=5&amp;language=en_US" target="_blank">Set Up Agentforce for Revenue Cloud</a></td>

          </tr>
        </tbody>
      </table>

## Considerations

- The agent is available to authenticated users in Lightning Experience. Customers and partners who use Experience Cloud don’t yet have access to external digital agents.
- If multiple invoice line records are found, the agent presents them as a selectable list for users to choose from.

## Examples of Utterances Classified to This Subagent

- Explain the Slack line for the invoice DOC-00089.
- Explain the charges for invoice line Professional Services in invoice DOC-00089.
- I'm seeing a 'Slack' charge line for three units here, but the original order was placed for one unit. Can you explain?
- Can you also explain the "Usage for SMS" charge? I thought that was included in my AT&T mobile plan.
- Why is there an overage charged in the invoice DOC-0075?
- Hi, I see charges for Professional Services on this invoice, but the service wasn't fully delivered. Can you explain the charge breakdown?
- Why am I charged for 10 monitors when I only ordered 6?

- **[Billing Employee Assistance Use Case](https://help.salesforce.com/s/articleView?id=ind.billing_agentforce_billingagent_usecase.htm&release=264.0.0&type=5)**  
    At Acme, the billing team spent hours digging through orders, amendments, and cancellations whenever a customer questioned an invoice. Each case meant switching between systems, piecing together the story of a charge, and explaining it to the customer. This process often delayed resolutions and sometimes left customers frustrated.