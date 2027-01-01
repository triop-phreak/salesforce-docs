---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3dc518a3ab321cc772820abafd8d5415859f7f78625c41c42406e4cc036d4c4a
title: "Subagent: Billing Inquiries"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_agent_topic_billing_inquiries.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_agent_topic_billing_inquiries.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 008bf9e2c829a374a9d48f18cf22242c9508b0f8fbe2eb34d255f8cf3b74ea05
description: Use Agentforce to help internal teams quickly access and understand key billing information. The Billing Inquiries subagent answers questions about account balances, payment plans, upcoming payment dates, invoice details, and downloadable invoice documents. Users can ask about an account or a specific invoice, and the agent automatically identifies the right billing flow to run. The subagent consolidates information from Revenue Cloud Billing so teams can resolve billing questions efficiently and confidently.
products:
  - Revenue Cloud
release: "264"
---
# Subagent: Billing Inquiries

Use Agentforce to help internal teams quickly access and understand key billing information. The Billing Inquiries subagent answers questions about account balances, payment plans, upcoming payment dates, invoice details, and downloadable invoice documents. Users can ask about an account or a specific invoice, and the agent automatically identifies the right billing flow to run. The subagent consolidates information from Revenue Cloud Billing so teams can resolve billing questions efficiently and confidently.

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

            <td class="slds-cell-wrap" style="vertical-align:top;">BillingInquiries</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Included actions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_revenue_get_account_balance.htm&amp;type=5&amp;language=en_US" target="_blank">Get Account Balance</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_revenue_get_next_due_payment.htm&amp;type=5&amp;language=en_US" target="_blank">Retrieve Next Due Payment</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_revenue_get_payment_plan_details.htm&amp;type=5&amp;language=en_US" target="_blank">Generate Payment Plan Details</a></p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_revenue_get_latest_invoice_and_document_pdf.htm&amp;type=5&amp;language=en_US" target="_blank">Get Invoice Document PDF</a></p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.rev_agent_setup.htm&amp;type=5&amp;language=en_US" target="_blank">Set Up Agentforce for Revenue Cloud</a></td>

          </tr>
        </tbody>
      </table>

## Examples of Utterances Classified to This Subagent

  
| User Sample Input | Actions Engaged | Agent Response |
| --- | --- | --- |
| “How much do I currently owe?” | Get Account Balance | The agent summarizes the net amount due across outstanding invoices, including debit memos, credit memos, payments, and refunds. |
| “Can you tell me the current account balance for my account?” | Get Account Balance | The agent retrieves posted invoices, credits, debits, payments, and refunds to summarize the outstanding balance for the requested account. |
| “When is my next payment due?” | Retrieve Next Due Payment | The agent identifies the earliest upcoming due date and the due amount for one or more invoices. |
| “What is the next payment for account ABC Corp?” | Retrieve Next Due Payment | The agent returns the next due amount and date for that account. |
| “Can you get me the payment plan for my invoice?” | Generate Payment Plan Details | The agent returns payment installment amounts, dates, and statuses for the specified invoice. |
| “Get the payment plan for invoice DOC-12345.” | Generate Payment Plan Details | The agent reads the invoice details and returns the full payment schedule. |
| “Can you show me my latest bill?” | Get Invoice Document PDF | The agent retrieves the most recent posted invoice and provides a downloadable PDF link. |
| “Download the latest invoice for this account.” | Get Invoice Document PDF | The agent fetches the latest invoice and provides the file link in Markdown format. |