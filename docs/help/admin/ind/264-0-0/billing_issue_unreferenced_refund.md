---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6c0deee2b31fb584dbbf246e2b3b87840b4e9851ad17a3620a1ce23b7d6174c0
title: Issue Refund Against a Credit Memo
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_issue_unreferenced_refund.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_issue_unreferenced_refund.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a9b0c09a4a9081a701f9c2fde9008bcfd40336f7660490b90204be5df7bc3cb2
description: Return an available credit balance to a customer by issuing a refund against a credit memo, paid to a saved payment method on a third-party gateway.
products:
  - Revenue Cloud
release: "264"
---
# Issue Refund Against a Credit Memo

Return an available credit balance to a customer by issuing a refund against a credit memo, paid to a saved payment method on a third-party gateway.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Billing license</a>. Contact your Salesforce account executive for more information.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d182771e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d182771e73 ">To issue an unreferenced refund:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d182771e73 ">
              <p>Payment Admin permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Payment Operations User permission
                set</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you issue an unreferenced refund, confirm that the customer has an available credit balance on the credit memo, that the account uses a supported third-party payment gateway, and the payment gateway supports processing of unreferenced refunds. Also, make sure that a saved card payment method is available on the credit memo or billing account.

1. Open the credit memo that has the available credit balance you want to refund.
2. Confirm the available credit balance and the saved payment method on the credit memo.
    
    If no saved payment method is stamped on the credit memo, Billing resolves one from the billing account. To refund to a specific card, select the saved payment method on the credit memo.
3. Issue the refund against the credit memo or a credit memo line, and enter the refund amount.
    
    With header-level application, the refund applies to the credit memo as a whole. With line-level application, Billing distributes the refund amount across the credit memo charge lines that have an open balance, starting with the line that has the largest open balance.
4. Submit the refund.
    
    Billing sends the refund to the saved payment method through the third-party payment gateway and reduces the outstanding credit balance. On a synchronous gateway, the refund status changes to Processed. On an asynchronous gateway, the status stays Pending until the gateway confirms the refund, and then changes to Processed.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example

A customer has an available credit balance of $200 on a credit memo set for header-level application. You issue an unreferenced refund of $200 against the credit memo, paid to the customer's saved card. Billing reduces the credit memo's pending balance by $200 and sets the refund balance to zero.

To confirm the refund reached the customer, check the refund status. If the status stays Pending on an asynchronous gateway, wait for the gateway to confirm the refund before you take further action.