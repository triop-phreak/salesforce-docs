---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cb805f953c7cb8e51c2eb8c4f936d979f75b4c0e5cb24439d9c919dbb9ea90cd
title: Send Policy Transactions to Billing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/ins_brokerage_billing_send_policy_transactions_to_billing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.ins_brokerage_billing_send_policy_transactions_to_billing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9ab9ddbada1591f7d1e19430a0e166cf891f1e03c42dbb0bd18c6429756d6b7d
description: Initiate the billing process to convert policy transaction data into billing schedules. This action processes the transaction details and creates Billing Schedule Groups and Billing Schedules, which drive invoice generation.
products:
  - Insurance
release: "264"
---
# Send Policy Transactions to Billing

Initiate the billing process to convert policy transaction data into billing schedules. This action processes the transaction details and creates Billing Schedule Groups and Billing Schedules, which drive invoice generation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions where Insurance Brokerage is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d290463e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d290463e70 ">To send policy transactions to billing:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d290463e70 ">Context Service Runtime, Billing Operations User, FSC Insurance, Insurance Brokerage
              Policy Management User Advanced, Insurance Billing Integration User, and Insurance Billing
              Integration</td>

          </tr>
        </tbody>
      </table>

1. Open an insurance policy record.
2. Navigate to the Insurance Policy Transactions related list on the policy.
3. Open the transaction record that you want to bill.
4. Click **Send to Billing**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note The Send to Billing action checks billing type eligibility only when eligible billing types are configured in Agency Billing setup. If no setup record exists, the check doesn't apply and all billing types are allowed. If a setup record exists but no eligible billing types are configured, the check still applies and the action isn't available for any policy.

To verify that the schedules were created, navigate to the Insurance Policy record and review the Billing Schedule Groups related list. Each Billing Schedule Group corresponds to a billable component, typically at the coverage level.