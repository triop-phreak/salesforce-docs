---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ce41bac1cc6cbef6d5a368ea40e2fb631976daacf3056ddf8ff3b2a98f3d63ab
title: Get to Know No Profile, No Card, No Receipt (NRR) Returns
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_returns_nrr_faq.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_returns_nrr_faq.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bc076a372d86434bb8cf1063f716465abe761a2ee4a57d12b7768a84c9954b4f
description: No Profile, No Card, No Receipt (NRR) returns allow retailers to process returns without the original order details. Point of Sale creates a new staged order with the items for return, which enables processing returns or exchanges, even without a receipt. Refunds for NRR returns are issued using the tender configured in the NRR policy.
products:
  - Commerce
release: "264"
---
# Get to Know No Profile, No Card, No Receipt (NRR) Returns

No Profile, No Card, No Receipt (NRR) returns allow retailers to process returns without the original order details. Point of Sale creates a new staged order with the items for return, which enables processing returns or exchanges, even without a receipt. Refunds for NRR returns are issued using the tender configured in the NRR policy.

## NRR vs. Receipted Returns

This table outlines the differences between a receipted and a nonreceipted transaction.

 
| NRR | Returns |
| --- | --- |
| Original order details aren't available | Original order details can be retrieved |
| System creates a new staged order, containing all items the customer wants to return without a receipt | No internal or staged order is created as original order details are available |
| Returns are processed against the NRR order | Returns are processed against the original order |
| Refund can't be issued to the original tender. Instead, the tender configured in the NRR policy is used | Refund can be issued to the original tender |

## NRR Detailed Mechanics

If performing NRRs without a purchase receipt, Point of Sale's POS doesn't have the original order. The system makes an NRR order that includes the items you want to return. It then immediately processes a return or exchange (along with any other purchases) on the No Receipt Returns order.

For all exchanges and returns involving purchases, a new order is created for the purchased items.

The user can see the NRR order being created and it is posted to the Point of Sale OMS and, if needed, to the external OMS.

## NRR Flow Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d135337e124">description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d135337e127">example</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="description" class="slds-cell-wrap" style="vertical-align:top;" headers="d135337e124 "><strong>NRR (Create)</strong></td>

            <td data-label="example" class="slds-cell-wrap" style="vertical-align:top;" headers="d135337e127 ">N/A</td>

          </tr>
          <tr class="">
            <td data-label="description" class="slds-cell-wrap" style="vertical-align:top;" headers="d135337e124 ">An NRR order is created, containing all the items being returned without a purchase
              receipt. The order is always a cash order with a total equivalent to the lowest historical
              prices of the returning items. The created order is posted to the external OMS.</td>

            <td data-label="example" class="slds-cell-wrap" style="vertical-align:top;" headers="d135337e127 ">
              <p>NRR without Purchase</p>
              <ul>
                <li>A customer returns item 2001 without a receipt. The lowest historical price is
                  $10.00.</li>

                <li>NRRs order #PS00001101 is created with item 2001, totaling $10.00 with cash as the
                  tender.</li>

                <li>The order status is updated to RETURNED, and the amount is refunded using the
                  configured tender.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="description" class="slds-cell-wrap" style="vertical-align:top;" headers="d135337e124 "><strong>NRR (Update)</strong></td>

            <td data-label="example" class="slds-cell-wrap" style="vertical-align:top;" headers="d135337e127 ">N/A</td>

          </tr>
          <tr class="">
            <td data-label="description" class="slds-cell-wrap" style="vertical-align:top;" headers="d135337e124 ">The newly created NRR order is updated with the return or exchange details. The update
              is posted to the external OMS.</td>

            <td data-label="example" class="slds-cell-wrap" style="vertical-align:top;" headers="d135337e127 ">
              <p>NRR with Even Exchange</p>
              <ul>
                <li>A customer exchanges item 2001 (Red) for item 2001 (Blue) without a receipt.</li>

                <li>NRRs order #PS00001101 is created with item 2001 (Red).</li>

                <li>The order status is updated to RETURNED.</li>

                <li>A new order #PS00001102 is created for item 2001 (Blue).</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="description" class="slds-cell-wrap" style="vertical-align:top;" headers="d135337e124 "><strong>New Order (Create)</strong></td>

            <td data-label="example" class="slds-cell-wrap" style="vertical-align:top;" headers="d135337e127 ">N/A</td>

          </tr>
          <tr class="">
            <td data-label="description" class="slds-cell-wrap" style="vertical-align:top;" headers="d135337e124 ">If a purchase is made along with the NRRs, a new sale order is created for the
              purchased items. The cash amount from the NRR order is used as one of the tenders. The new
              order is posted to the external OMS.</td>

            <td data-label="example" class="slds-cell-wrap" style="vertical-align:top;" headers="d135337e127 ">
              <p>NRR with Purchase</p>
              <ul>
                <li>A customer returns/exchanges item 2001 and purchases item 3131 without a receipt. The
                  lowest historical price of item 2001 is $10.00, and item 3131 is $45.00.</li>

                <li>NRR order #PS00001101 is created with item 2001, totaling $10.00 as a cash order.</li>

                <li>The order status is updated to RETURNED/EXCHANGED.</li>

                <li>A new order #PS00001102 is created for item 3131, totaling $45.00. The order uses
                  $10.00 (cash) from PS00001101, and the remaining $35.00 is charged to the customer.</li>

                <li>The customer pays $35.00 and receives a receipt for order #PS00001102, which can later
                  be used for returns or exchanges.</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Summary of Order Creation and Updates for NRRs

   
| NRR Type | NRR odrer (Create) | NRR ORder (UPdate) | New Order (Create) |
| --- | --- | --- | --- |
| Pure Return | Y | Y | N |
| Return with purchase where payment is performed | Y | Y | Y |
| Return with purchase where refund is issued | Y | Y | Y |
| Even Exchange | Y | Y | Y |
| Even Exchange with purchase | Y | Y | Y |

Y

Order is created/updated and posted to the external system.

N

Order isn’t created.