---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aa80c37e3c15d7c1da9817da1fabf3a483f3464e105e8c539e7b3e4a69e1897b
title: View Failed Orders Report
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_reports_failed_orders_report.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_reports_failed_orders_report.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2804f33cebab7a20b49fdfdbb61cd72aaafef4ff8e14c0c46303c11e4a142612
description: View reports of orders that didn’t process in Point of Sale CMS so that users can verify the payments for those orders.
products:
  - Commerce
release: "264"
---
# View Failed Orders Report

View reports of orders that didn’t process in Point of Sale CMS so that users can verify the payments for those orders.

These features are supported:

- Provide multitender support.
- Provide multiorderID search, for example PS000001, PS000002.
- Provide multiorder status, tender status, and tender reversal status search.
- Provide suggestions to users on action to be taken on the tender from the failed order. The actions ‌can be to issue a refund manually or review the payment transaction, and so on.
- Provide a mechanism for the users to confirm if they took the action or not.

## Prerequisites

- Modern POS App Build: 8.1.1 or later
- Platform Support: iPad, iPod, and iPhone
- Offline Support: yes

## Configure and Setup Point of Sale CMS for Failed Order Reports

Prepare your system to generate one of three types of failed order reports in Retail Cloud CMS.

### Failed Orders Report

1. Go to **Orders > Failed Orders Report**.
2. Specify a date range with a specified time zone.
3. Configure the filters and select **SEARCH**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note Note:

Filtering the Order ID field with multiple order IDs must be comma-separated, that is, PS000001, PS000002, PS000003.

The Failed Orders will generate a report including a column labeled "Review Status". It's here that users are notified that a transaction needs to be reviewed and to act.

- Generate a Failed Orders report.
- Under **Review Status**, select N**EEDS REVIEW**.
- Review the notification popup including the status and recommended action.
- After reviewing it, select **Reviewed**.
- The Review Status will update to Done, indicating that the transaction has been reviewed.

### Failed Orders Report (Manual Reconciliation)

This generates a report of all failed orders that need manual intervention. That is, reviewing the payment transaction in the Payment Gateway portal or issuing refunds manually through the payment gateway.

1. Go to **Alerts > Failed Orders Report (Manual Reconciliation)**.
2. Specify a date range with a specified time zone.
3. (Optional) Under **Order ID**, you can filter orders with order ID(s).
4. Select **SEARCH**. Expect to see a list of orders with a Payment Tender Status as either "Approved" or "Aborted" as well as a Tender Auto Refund as "Not Applicable".

This feature sends an email if there's a failed order that requires action from the recipient. You can set the frequency and addresses for the emails.

- Go to **Advanced > Monitoring**.
- Select **Create** in the upper right.
- Fill out the fields under **Basic Policy Information and Subscribers**.
- Under Subscriptions, select **Failed Orders (Manual Reconciliation) for Event**.
- Select the frequency of the emails.
- Select **Save**.

### Failed Orders Report (Auto Refunded)

This generates a report of all the orders where Salesforce has issued the refund automatically.

1. Go to **Alerts > Failed Orders Report (Auto Refunded)**.
2. Specify a date range with a specified time zone.
3. (Optional) Under **Order ID**, you can filter orders with an order ID(s).
4. Select **SEARCH**. Expect to see a list of orders with a Payment Tender Status as "Approved" as well as a Tender Auto Refund as "Reverted".

## View Failed Order Report End User Documentation

View a description of the attributes in the generated failed order reports in Retail Cloud CMS.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <tbody>
            <tr class="">
              <td class="slds-cell-wrap" style="vertical-align:top;">Attribute </td>

              <td class="slds-cell-wrap" style="vertical-align:top;">Description</td>

            </tr>
            <tr class="">
              <td class="slds-cell-wrap" style="vertical-align:top;">Order ID</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">The order ID. </td>

            </tr>
            <tr class="">
              <td class="slds-cell-wrap" style="vertical-align:top;">Order Status</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">
                <p>The order status:</p>
                <ul>
                  <li>Canceled—The order has been canceled. </li>

                  <li>Failed—The order has failed or the remote <a href="https://help.salesforce.com/s/articleView?id=commerce.rt_pos_checkout_pbl_overview.htm&amp;release=264.0.0&amp;type=5" title="Point of Sale's POS app offers Pay by Link functionality with two distinct payment flows. The In-Store Payment flow lets customers pay right away by scanning a QR code with their phone. The Remote Payment flow lets customers get an email link to pay later. Both payment flows are supported by Adyen and Verifone payment gateway terminals."><u>Pay by Link</u></a> has expired.</li>

                  <li>Pending—The order is still pending. </li>

                  <li>Pending Order—The order is still pending, but the payment status is
                    approved.</li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td class="slds-cell-wrap" style="vertical-align:top;">Failure Type</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">The type of failure associated with the order (for example Tender, Product (Gift
                Cards). For more information, read Gift Card as Product in <a href="https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_config_gift_cards_terminal.htm&amp;release=264.0.0&amp;type=5" title="Configure Point of Sale's Point of Sale (POS) to accept gift card payments, add value, cash out, and check balances, using a payment terminal. Merchants can select the integration approach that suits their needs, verifying all transactions are available through gateway reporting."><u>Gift Cards via Adyen Payment Terminal</u></a>.
              </td>

            </tr>
            <tr class="">
              <td class="slds-cell-wrap" style="vertical-align:top;">Payment Tender ID</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">The tender payment ID. It is recommended to configure Point of Sale's endpoint to
                only the POS account. If the endpoint is configured for all transactions (for example,
                Adyen) it ‌results in inaccurate IDs for nonPOS orders.</td>

            </tr>
            <tr class="">
              <td class="slds-cell-wrap" style="vertical-align:top;">Payment Tender Method</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">The tender method, that is, cash, credit card, and so on</td>

            </tr>
            <tr class="">
              <td class="slds-cell-wrap" style="vertical-align:top;">Payment Tender Status</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">
                <p>The tender payment status:</p>
                <ul>
                  <li>Canceled—The tender was canceled.</li>

                  <li>Approved—The tender was approved.</li>

                  <li>Declined—The tender was declined.</li>

                  <li>Unknown—The tender status is unknown.</li>

                  <li>Aborted—The tender status was aborted.</li>

                  <li>Unverified—The tender's status was unverified.</li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td class="slds-cell-wrap" style="vertical-align:top;">Tender Auto Refund</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">
                <p>The tender reversal status:</p>
                <ul>
                  <li>Reverted—The tender was reverted successfully. </li>

                  <li>Reversal Failure—The tender reversal failed.</li>

                  <li>Not Applicable—There's no tender reversal needed.</li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td class="slds-cell-wrap" style="vertical-align:top;">Reason</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">
                <p>The reason as to why the order has failed. Hover over the grey information icon to
                  show more details. </p>
                <p>Reasons differ for why phase two failed: </p>
                <ul>
                  <li>Network failure (network lost in the middle of API call). </li>

                  <li>Request Timeout </li>

                  <li>No network. </li>

                  <li>Backend failure (Generic network failure for other reasons where we didn't get
                    back response from the backend). </li>

                  <li>Gift Card Failure (Beginning 9.2.1)</li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td class="slds-cell-wrap" style="vertical-align:top;">Review Status </td>

              <td class="slds-cell-wrap" style="vertical-align:top;">Suggestions to users on action to be taken on the tender from the failed order.
                This includes the status and recommended action. </td>

            </tr>
            <tr class="">
              <td class="slds-cell-wrap" style="vertical-align:top;">Store ID</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">The store's ID.</td>

            </tr>
            <tr class="">
              <td class="slds-cell-wrap" style="vertical-align:top;">Associate ID</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">The associate's ID.</td>

            </tr>
            <tr class="">
              <td class="slds-cell-wrap" style="vertical-align:top;">Order Amount</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">The total order amount.</td>

            </tr>
            <tr class="">
              <td class="slds-cell-wrap" style="vertical-align:top;">Payment Tender Amount</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">The total tender amount. </td>

            </tr>
            <tr class="">
              <td class="slds-cell-wrap" style="vertical-align:top;">Order Date</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">The date of the order.</td>

            </tr>
            <tr class="">
              <td class="slds-cell-wrap" style="vertical-align:top;">Payment Date</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">The date of the payment.</td>

            </tr>
            <tr class="">
              <td class="slds-cell-wrap" style="vertical-align:top;">Details</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">Select View Details to view more information that is in-depth. </td>

            </tr>
          </tbody>
        </table>

## Payment Error Handling for Failed Orders

Check payment records in Point of Sale when orders fail and review reports for canceled or declined payments.

For information about payment error handling, see this [article.](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_pay_gate_error_handling.htm&release=264.0.0&type=5 "An order failure with unknown payment statuses is critical. Point of Sale made enhancements addressing this issue by adding additional parameters and descriptive order statuses in the CMS reporting. Additionally, there is the abort option in the app's user interface to mark the payment status as unknown in case of communication failures between the app and the terminal. This enables you to verify and reconcile the transaction later depending on the order status in the CMS failed order report.")

### Failed Order Report User Guide

If any of the orders aren't completed in the Point of Sale app, each tender in the order will be recorded in the failed order report. In these cases, check the failed order reports to view the tender records:

- The credit card payment method is chosen on the cart page and the card payment is canceled, denied, or aborted. The associate resets the tenders to change the cart.
- The credit card payment method is selected on the cart page, but due to timeout or other reasons, the associate resets the tender.
- Paying in any tender on the multiple tender pages and the payment method is reset.
- The network's fluctuations cause orders to fail.
- A failed order in offline mode.
- A failed order due to network delay.
- A failed order due to response delay.
- A failed order due to no confirmation received from the system.
- The app crashed while taking payment.
- The app went into the background while taking payment.
- Gift card issue, or load fails after taking payment. (Gift Card via Adyen Terminal only)

Auto refund, as a subset of the failed order report, only shows records of credit card payments and credit card purchases that were successfully refunded. In these cases, check the failed order report to view the tender records.

- If the credit card payment is approved and successfully refunded

Manual Reconciliation, as a subset of the failed order report, only shows records of credit card payments and credit card payments that weren't successfully refunded. In these cases, check the failed order report to view the tender records.

- If there's a credit card payment approved but wasn't successfully refunded.
- A failed order due to app time out or network delay and Point of Sale service not processing the order which needs to be reviewed and manually reconciled.

### Failed Order Scenarios

These scenarios list their expected behavior in the CMS and in the app.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
            </colgroup>
            <tbody>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">Scenario</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">Expected Behavior in CMS</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">Expected Behavior in App</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">Log into a shop, add any product, place an order, pay by credit card, and
                  submit the order. </td>

                <td class="slds-cell-wrap" style="vertical-align:top;">This will be a successful order and therefore, there will be no record in the
                  Failed Order Report.</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">The order history has the record and the data is correct.</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">Log into a shop, add any product, select credit card as the type of payment,
                  and wait five minutes. </td>

                <td class="slds-cell-wrap" style="vertical-align:top;">The Failed Order Report shows the record with an Order Status as
                  Pending.</td>

                <td class="slds-cell-wrap" style="vertical-align:top;"> </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">Log into a shop, add any product, select credit card as the type of payment,
                  pay by card, and submit the order.</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">This will be a successful order and therefore, there will be no record in the
                  Failed Order Report.</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">The order history has the record and the data is correct.</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">Log into a shop, add any product, select credit card as the type of payment,
                  pay by card, cancel it, and select any other tender or price to reset the
                  tender.</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <p>The Failed Order Report shows the record with an Order Status as Failed. The
                    Payment Status as Canceled and the Payment Method as Credit Card. The Order Status
                    will change from Pending to Failed.</p>
                  <p style="margin-bottom:0;">Select View Order Details to get in-depth order details.</p>
                </td>

                <td class="slds-cell-wrap" style="vertical-align:top;"> </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">Log into a shop, add any product, select credit card as the type of payment,
                  pay by card. The credit card is declined, and select any other tender or price to
                  reset tender</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <p>The Failed Order Report shows the record with an Order Status as Failed, the
                    Payment Status as Declined, and the Payment Method as Credit Card. The Order
                    Status will change from Pending to Failed.</p>
                  <p style="margin-bottom:0;">Select View Order Details to get in-depth order details. </p>
                </td>

                <td class="slds-cell-wrap" style="vertical-align:top;"> </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">Log into a shop, add any product, select credit card as the type of payment,
                  pay by card, cancel it, and select any other tender or price to reset the
                  tender.</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <p>The Failed Order Report shows the record with an Order Status as Failed, the
                    Payment Status is Canceled, and the Payment Method as Credit Card.</p>
                  <p style="margin-bottom:0;">Select View Order Details to get in-depth order details. </p>
                </td>

                <td class="slds-cell-wrap" style="vertical-align:top;"> </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">Log into a shop, add any product, select credit card as the type of payment,
                  pay by card. The credit card is declined, and select any other tender or price to
                  reset tender</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <p>The Failed Order Report shows the record with an Order Status as Failed and the
                    Payment Status as Declined. The Payment Method as Credit Card.</p>
                  <p style="margin-bottom:0;">Select View Order Details to get in-depth order details. </p>
                </td>

                <td class="slds-cell-wrap" style="vertical-align:top;"> </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">Log into a shop, add any product, select Multiple Tender, pay by card. The card
                  is declined, and select reset. </td>

                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <p>The Failed Order Report shows the record with an Order Status as Failed, the
                    Payment Status as Declined, and the Payment Method as Credit Card.</p>
                  <p style="margin-bottom:0;">Select View Order Details to get in-depth order details. </p>
                </td>

                <td class="slds-cell-wrap" style="vertical-align:top;"> </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">Log into a shop, add any product, select Multiple Tender, pay by card, cancel
                  it, and select reset. </td>

                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <p>The Failed Order Report shows the record with an Order Status as Failed, the
                    Payment Status as Canceled, and the Payment Method as Credit Card.</p>
                  <p style="margin-bottom:0;">Select View Order Details to get in-depth order details. </p>
                </td>

                <td class="slds-cell-wrap" style="vertical-align:top;"> </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">Log into a shop, add any product, select Multiple Tender, pay by card, cancel
                  it, pay the full price with a different card, and submit the order</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">This is a successful order and therefore, there's no record in the Failed Order
                  Report.</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">The order history has the record and the data is correct.</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">Log into a shop, add any product, select Multiple Tender, pay by card, cancel
                  it, pay a partial price with a different card, and reset the tender.</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <p>The Failed Order Report shows the record with an Order Status as Failed. There
                    are two tenders with the same Order ID: payment one is canceled and payment two is
                    approved. In payment 2, the Payment Revert Status is Auto-Reverted.</p>
                  <p>Payment two record shows shown on the Auto Reconciliation page.</p>
                  <p style="margin-bottom:0;">Select View Order Details to get in-depth order details. </p>
                </td>

                <td class="slds-cell-wrap" style="vertical-align:top;"> </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">Log into a shop, add any product, select Multiple Tender, pay by card, cancel
                  it, pay a partial price with a different card, and reset the tender.</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <p>The Failed Order Report shows the record with an Order Status as Failed. There
                    will be two tenders with the same Order ID: payment one will be canceled and
                    payment 2 will be approved. In payment 2, the Payment Revert Status will be
                    Reversal Failure. </p>
                  <p>Payment 2 can’t revert and the record shows on the Manuel Reconcile page.</p>
                  <p style="margin-bottom:0;">Select View Order Details to get in-depth order details. </p>
                </td>

                <td class="slds-cell-wrap" style="vertical-align:top;"> </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <p style="margin-bottom:0;">Log into a shop, add any product, select Multiple Tender, pay full price by any
                    failed payment (credit card, gift card, or cash), and submit the order. </p>
                </td>

                <td class="slds-cell-wrap" style="vertical-align:top;">This will be a successful order and therefore, there will be no record in the
                  Failed Order Report.</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">The order history has the record and the data is correct.</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">Log into a shop, add any product, select Multiple Tender, pay by any failed
                  payment (credit card, gift card, or cash), pay also by some approved payment, and
                  reset the tender. </td>

                <td class="slds-cell-wrap" style="vertical-align:top;">The Failed Order Report shows the record for all tenders.</td>

                <td class="slds-cell-wrap" style="vertical-align:top;"> </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">Log into a shop, add any product, select Multiple Tender, pay by credit
                  card(s), and wait five minutes.</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">The Failed Order Report shows the record with an Order Status as Pending Order
                  for all tenders. After five minutes, if reset, then it will change to Failed.
                  However, if after five minutes, if the payment is submitted, then CMS won't show any
                  record. </td>

                <td class="slds-cell-wrap" style="vertical-align:top;"> </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">The iPad is switched to offline mode and an order is placed offline. </td>

                <td class="slds-cell-wrap" style="vertical-align:top;">The same behavior will exhibit in the previous examples. </td>

                <td class="slds-cell-wrap" style="vertical-align:top;"> </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">If the backend receives the phase two call, and is processing, but the app
                  displays a time-out error.</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">The order will display in both the Successful Order and Failed Order reports as
                  this is an expected behavior.</td>

                <td class="slds-cell-wrap" style="vertical-align:top;"> </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <p>This is only for Gift Card via Adyen Terminal.</p>
                  <p style="margin-bottom:0;">Log into a shop, add gift card product, pay any tender payment, gift card
                    issue/load fails, order is failed, and cart is reinit. </p>
                </td>

                <td class="slds-cell-wrap" style="vertical-align:top;">The Failed Order Report shows the record for all tenders. For versions 9.1.2
                  and earlier, any credit card tenders won't be reversed automatically. In versions
                  9.2.1 and later, credit card tenders will be automatically reversed. </td>

                <td class="slds-cell-wrap" style="vertical-align:top;"> </td>

              </tr>
            </tbody>
          </table>

- If you don’t save the order and wait five minutes (staging) / six hours (production), regardless of the payment tender method (cash, credit card, and so on), all orders will have an order status as "Pending".
- Orders made with a credit card will have an order status as "Pending Orders" and the reason as "Missing Finalize Order Call". This means the POS app request to the backend wasn't successful or the backend hasn't received any of the POS requests yet.

## Merchant Onboarding for Failed Orders

Configure the email alert in Point of Sale CMS to receive the details on the failed orders. The system can generate an email with a daily, weekly, and monthly list of failed orders.

The email contains a CSV attachments wth a list of failed orders. For more information about configuring email communication, see [View Failed Orders Report](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_reports_failed_orders_report.htm&release=264.0.0&type=5 "View reports of orders that didn’t process in Point of Sale CMS so that users can verify the payments for those orders."). The email contains failed orders that need manual intervention.

See the below failed order scenarios and the actions that the user has to take.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:20%">
            <col style="width:20%">
            <col style="width:20%">
            <col style="width:20%">
            <col style="width:20%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" id="d200409e1106">Use Case</th>
              <th scope="col" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" id="d200409e1109">Payment Tender Method</th>
              <th scope="col" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" id="d200409e1112">Payment Tender Status</th>
              <th scope="col" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" id="d200409e1115">Refund Status </th>
              <th scope="col" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" id="d200409e1118">Action &amp; Description</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td dir="ltr" class="slds-cell-wrap" colspan="5" style="vertical-align:top;" headers="d200409e1106 d200409e1109 d200409e1112 d200409e1115 d200409e1118 ">Order Status = FAILED</td>

            </tr>
            <tr class="">
              <td data-label="Use Case" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d200409e1106 ">App killed. Card was accepted at the terminal, but the payment reversal
                failed. </td>

              <td data-label="Payment Tender Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d200409e1109 ">
                <p dir="ltr">RemotePayByLink</p>
                <p dir="ltr">/</p>
                <p style="margin-bottom:0;" dir="ltr">PayByLink</p>
              </td>

              <td data-label="Payment Tender Status" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d200409e1112 ">APPROVED</td>

              <td data-label="Refund Status" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d200409e1115 ">REVERSAL_FAILURE</td>

              <td data-label="Action &amp; Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d200409e1118 ">
                <p dir="ltr">Action = REVERSAL_FAILURE</p>
                <p style="margin-bottom:0;" dir="ltr">Credit card payment can’t be reversed. Review the transaction and issue a refund
                  if required.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Use Case" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d200409e1106 ">Order approved on the terminal, but there was a timeout while confirming the
                order. Backend received information.</td>

              <td data-label="Payment Tender Method" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d200409e1109 ">Credit Card</td>

              <td data-label="Payment Tender Status" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d200409e1112 ">APPROVED</td>

              <td data-label="Refund Status" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d200409e1115 ">REVERSAL_FAILURE</td>

              <td data-label="Action &amp; Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d200409e1118 ">
                <p dir="ltr">Action = REVERSAL_FAILURE</p>
                <p style="margin-bottom:0;" dir="ltr">Credit card payment can’t be reversed. Review the transaction and issue a refund
                  if required.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Use Case" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d200409e1106 ">Order approved on the terminal, but there was a timeout while confirming the
                order. The backend didn't receive any information.</td>

              <td data-label="Payment Tender Method" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d200409e1109 ">Credit Card</td>

              <td data-label="Payment Tender Status" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d200409e1112 ">APPROVED</td>

              <td data-label="Refund Status" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d200409e1115 ">REVERSAL_FAILURE</td>

              <td data-label="Action &amp; Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d200409e1118 ">
                <p dir="ltr">Action = REVERSAL_FAILURE</p>
                <p style="margin-bottom:0;" dir="ltr">Credit card payment can’t be reversed. Review the transaction and issue a refund
                  if required.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Use Case" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d200409e1106 ">Order approved on the terminal, but there was a timeout while confirming the
                order. The backend didn't receive any information.</td>

              <td data-label="Payment Tender Method" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d200409e1109 ">Credit Card</td>

              <td data-label="Payment Tender Status" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d200409e1112 ">APPROVED</td>

              <td data-label="Refund Status" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d200409e1115 ">REVERSAL_FAILURE</td>

              <td data-label="Action &amp; Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d200409e1118 ">
                <p dir="ltr">Action = REVERSAL_FAILURE</p>
                <p style="margin-bottom:0;" dir="ltr">Credit card payment can’t be reversed. Review the transaction and issue a refund
                  if required.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Use Case" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d200409e1106 ">App killed. Card was accepted at the terminal.</td>

              <td data-label="Payment Tender Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d200409e1109 ">
                <p dir="ltr">RemotePayByLink</p>
                <p dir="ltr">/</p>
                <p style="margin-bottom:0;" dir="ltr">PayByLink</p>
              </td>

              <td data-label="Payment Tender Status" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d200409e1112 ">APPROVED</td>

              <td data-label="Refund Status" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d200409e1115 ">NOT_APPLICABLE</td>

              <td data-label="Action &amp; Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d200409e1118 ">
                <p dir="ltr">Action = ISSUE_REFUND</p>
                <p style="margin-bottom:0;" dir="ltr">Payment was captured, but the order wasn't processed. Review the payment process
                  and issue a refund.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Use Case" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d200409e1106 ">Pending Order sync failed on app</td>

              <td data-label="Payment Tender Method" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d200409e1109 ">Credit Card</td>

              <td data-label="Payment Tender Status" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d200409e1112 ">APPROVED</td>

              <td data-label="Refund Status" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d200409e1115 ">NOT_APPLICABLE</td>

              <td data-label="Action &amp; Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d200409e1118 ">
                <p dir="ltr">Action = ISSUE_REFUND</p>
                <p style="margin-bottom:0;" dir="ltr">Payment was captured, but the order wasn't processed. Review the payment process
                  and issue a refund.</p>
              </td>

            </tr>
            <tr class="">
              <td dir="ltr" class="slds-cell-wrap" colspan="5" style="vertical-align:top;" headers="d200409e1106 d200409e1109 d200409e1112 d200409e1115 d200409e1118 ">Order Status = PENDING_ORDER</td>

            </tr>
            <tr class="">
              <td data-label="Use Case" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d200409e1106 ">App killed. Card was accepted at the terminal. </td>

              <td data-label="Payment Tender Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d200409e1109 ">
                <p dir="ltr">RemotePayByLink</p>
                <p dir="ltr">/</p>
                <p style="margin-bottom:0;" dir="ltr">PayByLink</p>
              </td>

              <td data-label="Payment Tender Status" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d200409e1112 ">APPROVED</td>

              <td data-label="Refund Status" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d200409e1115 ">NOT_APPLICABLE</td>

              <td data-label="Action &amp; Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d200409e1118 ">
                <p dir="ltr">Action = REVIEW_IF_REQUIRED_REFUND</p>
                <p style="margin-bottom:0;" dir="ltr">Credit card payment can’t be reversed. Review the transaction and issue a refund
                  if required.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Use Case" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d200409e1106 ">Backend unable to receive a call-back from payment gateway.</td>

              <td data-label="Payment Tender Method" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d200409e1109 ">CreditCard</td>

              <td data-label="Payment Tender Status" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d200409e1112 ">APPROVED</td>

              <td data-label="Refund Status" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d200409e1115 ">NOT_APPLICABLE</td>

              <td data-label="Action &amp; Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d200409e1118 ">
                <p dir="ltr">Action = REVIEW_IF_REQUIRED_REFUND</p>
                <p style="margin-bottom:0;" dir="ltr">Payment was captured, but the order wasn't processed. Review the payment process
                  and issue a refund.</p>
              </td>

            </tr>
            <tr class="">
              <td dir="ltr" class="slds-cell-wrap" colspan="5" style="vertical-align:top;" headers="d200409e1106 d200409e1109 d200409e1112 d200409e1115 d200409e1118 ">Order Status = PENDING</td>

            </tr>
            <tr class="">
              <td data-label="Use Case" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d200409e1106 ">Received PaybyLink, but the payment didn't go through.</td>

              <td data-label="Payment Tender Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d200409e1109 ">
                <p dir="ltr">RemotePayByLink</p>
                <p dir="ltr">/</p>
                <p style="margin-bottom:0;" dir="ltr">PayByLink</p>
              </td>

              <td data-label="Payment Tender Status" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d200409e1112 ">PENDING</td>

              <td data-label="Refund Status" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d200409e1115 ">NOT_APPLICABLE</td>

              <td data-label="Action &amp; Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d200409e1118 ">
                <p dir="ltr">Action = REVIEW_IF_REQUIRED_REFUND</p>
                <p style="margin-bottom:0;" dir="ltr">Payment was captured, but the order wasn't processed. Review the payment process
                  and issue a refund if required.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Use Case" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d200409e1106 ">Neither payment gateway call-back received or finalized confirmation from
                app.</td>

              <td data-label="Payment Tender Method" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d200409e1109 "> </td>

              <td data-label="Payment Tender Status" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d200409e1112 "> </td>

              <td data-label="Refund Status" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d200409e1115 ">NOT_APPLICABLE</td>

              <td data-label="Action &amp; Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d200409e1118 ">
                <p dir="ltr">Action = REVIEW_IF_REQUIRED_REFUND</p>
                <p style="margin-bottom:0;" dir="ltr">Payment was captured, but the order wasn't processed. Review the payment process
                  and issue a refund if required.</p>
              </td>

            </tr>
            <tr class="">
              <td dir="ltr" class="slds-cell-wrap" colspan="5" style="vertical-align:top;" headers="d200409e1106 d200409e1109 d200409e1112 d200409e1115 d200409e1118 ">Order Status = RETURN_FAILURE</td>

            </tr>
            <tr class="">
              <td data-label="Use Case" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d200409e1106 ">Refund was processed on the terminal, but the Return API call failed due to a
                backend issue. </td>

              <td data-label="Payment Tender Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d200409e1109 ">
                <p dir="ltr">Credit Card</p>
                <p dir="ltr">/</p>
                <p style="margin-bottom:0;" dir="ltr">Gift Card</p>
              </td>

              <td data-label="Payment Tender Status" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d200409e1112 ">PENDING</td>

              <td data-label="Refund Status" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d200409e1115 ">REFUND_APPROVED</td>

              <td data-label="Action &amp; Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d200409e1118 ">
                <p dir="ltr">Reason = BACKEND_FAILURE</p>
                <p dir="ltr">Reason Description = No response from Salesforce</p>
                <p dir="ltr">Action = REVIEW_IF_REQUIRED_REFUND_REVERSAL</p>
                <p style="margin-bottom:0;" dir="ltr">Refund approved, but order posting failed. Review the payment with the payment
                  provider to see if reversal is needed.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Use Case" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d200409e1106 ">Tender refunded on terminal, but Return API call failed due to
                network</td>

              <td data-label="Payment Tender Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d200409e1109 ">
                <p dir="ltr">Credit Card</p>
                <p dir="ltr">/</p>
                <p style="margin-bottom:0;" dir="ltr">Gift Card</p>
              </td>

              <td data-label="Payment Tender Status" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d200409e1112 ">PENDING</td>

              <td data-label="Refund Status" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d200409e1115 ">REFUND_APPROVED</td>

              <td data-label="Action &amp; Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d200409e1118 ">
                <p dir="ltr">Reason = NETWORK_FAILURE</p>
                <p dir="ltr">Reason Description = Network lost in the middle of API call</p>
                <p dir="ltr">Action = REVIEW_IF_REQUIRED_REFUND_REVERSAL</p>
                <p style="margin-bottom:0;" dir="ltr">Refund approved, but order posting failed. Review the payment with the payment
                  provider if reversal is needed.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Use Case" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d200409e1106 ">If app is closed/crashed in the middle of refund flow</td>

              <td data-label="Payment Tender Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d200409e1109 ">
                <p dir="ltr">Credit Card</p>
                <p dir="ltr">/</p>
                <p style="margin-bottom:0;" dir="ltr">Gift Card</p>
              </td>

              <td data-label="Payment Tender Status" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d200409e1112 ">PENDING</td>

              <td data-label="Refund Status" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d200409e1115 ">REFUND_UNKOWN</td>

              <td data-label="Action &amp; Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d200409e1118 ">
                <p dir="ltr">Reason = APP_CRASHED_OR_CLOSED</p>
                <p dir="ltr">Reason Description = App was closed or crashed after payment was initiated </p>
                <p dir="ltr">Action = REVIEW_REFUND_UNKNOWN</p>
                <p style="margin-bottom:0;" dir="ltr">Refund status is unknown. Review with the payment provider.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Use Case" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d200409e1106 ">Failure from terminal</td>

              <td data-label="Payment Tender Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d200409e1109 ">
                <p dir="ltr">Credit Card</p>
                <p dir="ltr">/</p>
                <p style="margin-bottom:0;" dir="ltr">Gift Card</p>
              </td>

              <td data-label="Payment Tender Status" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d200409e1112 ">PENDING</td>

              <td data-label="Refund Status" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d200409e1115 ">REFUND_UNKOWN</td>

              <td data-label="Action &amp; Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d200409e1118 ">
                <p dir="ltr">Reason = TERMINAL_FAILURE *</p>
                <p dir="ltr">Reason Description = Error after initiating refund transaction on the
                  terminal</p>
                <p dir="ltr">Action = REVIEW_REFUND_UNKNOWN</p>
                <p style="margin-bottom:0;" dir="ltr">Refund status is unknown, please review with the payment provider.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Use Case" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d200409e1106 ">If app is online but terminal is offline (Verifone SAF).</td>

              <td data-label="Payment Tender Method" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d200409e1109 ">Credit Card</td>

              <td data-label="Payment Tender Status" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d200409e1112 ">PENDING</td>

              <td data-label="Refund Status" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d200409e1115 ">REFUND_UNKOWN</td>

              <td data-label="Action &amp; Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d200409e1118 ">
                <p dir="ltr">Reason = SAF_FAILURE *</p>
                <p dir="ltr">Reason Description = The app is online but the terminal is offline</p>
                <p dir="ltr">Action = REVIEW_REFUND_UNKNOWN</p>
                <p style="margin-bottom:0;" dir="ltr">Refund status is unknown. Review with the payment provider.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Use Case" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d200409e1106 ">If app is online but terminal is offline (Verifone SAF).</td>

              <td data-label="Payment Tender Method" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d200409e1109 ">Credit Card</td>

              <td data-label="Payment Tender Status" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d200409e1112 ">PENDING</td>

              <td data-label="Refund Status" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d200409e1115 ">REFUND_DECLINED</td>

              <td data-label="Action &amp; Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d200409e1118 ">
                <p dir="ltr">Reason = SAF_FAILURE</p>
                <p dir="ltr">Reason Description = The app is online but the terminal is offline</p>
                <p dir="ltr">Action = REVIEW_REFUND_UNKNOWN</p>
                <p style="margin-bottom:0;" dir="ltr">Refund was declined. Check the status with the payment provider.</p>
              </td>

            </tr>
          </tbody>
        </table>

\* For app builds 10.3.1 and greater, Point of Sale introduced two new Reasons for failed orders with a status of "_Refund Failed_". Check the refund failed order status to understand what happened to the return order and manually reconcile it on the respective payment console.

On the POS app, there's a section called "Refund Failed Pending" where merchants can check for any unsynced refund failed orders.