---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: af2692f7da3f1e62939074ab926d4dd723ff266a36292c9ff3b16bffc244b27b
title: Unapply a Refund Line Payment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_unapply_refund_line.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_unapply_refund_line.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 20677c55be35adcc0a051e2124f24aeb18f6308f0cb1035faca88ba0b8af910a
description: Unapply a refund line payment applied to the wrong payment or for the wrong amount, and then restore the refund and payment balances. To unapply, create a refund line payment of type Unapplied that's linked to the original application.
products:
  - Revenue Cloud
release: "264"
---
# Unapply a Refund Line Payment

Unapply a refund line payment applied to the wrong payment or for the wrong amount, and then restore the refund and payment balances. To unapply, create a refund line payment of type Unapplied that's linked to the original application.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Billing license</a>. Contact your Salesforce account executive for more information.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d157317e76">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d157317e76 ">To unapply a refund line payment:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d157317e76 ">
              <p>Payment Admin permission set</p>
              <p>Or</p>
              <p style="margin-bottom:0;">Payment Operations User permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

An unapply always reverses the full amount of the original application. You can unapply each applied refund line payment only one time.

1. On the refund, click the **Related** tab.
2. In the Refund Line Payments related list, find the refund line payment that you want to reverse. Make sure that its Type is Applied and Has Been Unapplied is No.
3. In the Refund Line Payments related list, click **New**.
    
    The Refund field populates automatically.
4. For Type, select **Unapplied**.
5. For Associated Refund Line Payment, select the refund line payment that you want to reverse.
6. For Has Been Unapplied, select **NA**.
7. (Optional) For Unapplied Date, enter a date on or after the Applied Date of the associated refund line payment.
    
    If you leave it blank, Billing uses the current date and time.
8. Set the Amount, Refund, Payment, and Currency ISO Code fields to the same values as the associated refund line payment.
    
    If you leave Applied Date or Associated Account blank, Billing copies the value from the associated refund line payment.
9. Save the changes.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example

A $100 refund is applied through two refund line payments of $60 and $40. The $40 application is incorrect, so you unapply it. Billing changes the refund's Balance from $0 to $40, Total Unapplied from $0 to $40, and Net Applied from $100 to $60. You can then apply the $40 to the correct payment.

To confirm the unapply, check the refund, the payment, and the original refund line payment. On the refund, Balance and Total Unapplied increase by the unapplied amount, and Net Applied decreases by the same amount. On the payment, Balance increases by the same amount. On the original refund line payment, Has Been Unapplied is Yes and Unapplied Date is filled in.