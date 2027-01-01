---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9b195136e7bb0a373fa0b54a5720d406ec1b071c48bd4c3fcedaea132b15e55d
title: Preview Invoices
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/ins_brokerage_billing_preview_invoices.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.ins_brokerage_billing_preview_invoices.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e30cc3c08e4350fad2b15e0b66dd8c753d4f1b2f118e360c2f47ceda1d92afdf
description: Review upcoming invoice lines before generating invoices. Use Invoice Preview to see the invoice lines that are generated for billing schedules, without creating actual invoices. You can preview invoices at either the account level or for a specific Billing Schedule Group.
products:
  - Insurance
release: "264"
---
# Preview Invoices

Review upcoming invoice lines before generating invoices. Use Invoice Preview to see the invoice lines that are generated for billing schedules, without creating actual invoices. You can preview invoices at either the account level or for a specific Billing Schedule Group.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions where Insurance Brokerage is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d64327e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d64327e70 ">To generate invoice previews:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d64327e70 ">
              <p>Billing Admin</p>
              <p>OR</p>
              <p>Billing Operations User</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Billing
                Customer Service</p>
            </td>

          </tr>
        </tbody>
      </table>

Invoice Preview is provided as a standard Lightning App component. If the Preview Invoices tab isn’t visible, add the component to the page using Lightning App Builder and activate the page.

1. Open a Billing Schedule Group record.
2. Go to the Preview Invoices tab.
3. Enter a Preview Date to include invoice lines with billing dates on or before that date.
4. Enter Billing Periods to control how many upcoming billing periods to preview.
5. Click **Preview**.
    
    The preview displays the invoice lines that would be generated based on the current billing configuration. Invoice Preview doesn’t create invoices. It only helps validate timing and amounts before invoice generation.