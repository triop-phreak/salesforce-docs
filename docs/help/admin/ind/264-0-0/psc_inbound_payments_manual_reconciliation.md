---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2b7c29822c79efd96aa9c01220378cb2ccf2b733bffc357ee47431824b493b05
title: Reconcile a Payment Manually
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_inbound_payments_manual_reconciliation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_inbound_payments_manual_reconciliation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d784cc34e07223858dc6c1c3d01cf5d3304a381b63e537825b6e7e06b639ecc6
description: Reconcile a payment by hand when the out-of-the-box subscriber can't process a PaymentIntentEvent.
products:
  - Public Sector
release: "264"
---
# Reconcile a Payment Manually

Reconcile a payment by hand when the out-of-the-box subscriber can't process a PaymentIntentEvent.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d14666e60">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14666e60 ">To reconcile a payment manually:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14666e60 ">Payment Admin</td>

          </tr>
        </tbody>
      </table>

If the subscriber can't process a PaymentIntentEvent, for example because of a transient error, the platform retries the failed batch before it stops. The subscriber retries up to three times, for a total of four attempts. The delay grows with each attempt, starting at 5 seconds, for a cumulative wait of about 30 seconds. After that, the platform stops retrying the event.

To find the payments that need manual reconciliation, monitor for captured payments that don't have a linked PaymentLineInvoice record. For example, use a scheduled flow on the Payment object.

1. Identify the Payment records that are associated with the transaction.
2. Apply the payment to the invoice by creating a PaymentLineInvoice junction record.
3. Set the fee's Status to the appropriate value, such as Paid, Partially Paid, or Refunded.