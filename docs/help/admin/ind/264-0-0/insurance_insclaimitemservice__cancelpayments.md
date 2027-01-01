---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 93882c398060351690a122efaa03b90a6981abdab54e49e0f4a09a365fd6d190
title: InsClaimItemService:cancelPayments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insclaimitemservice__cancelpayments.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimitemservice__cancelpayments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 16b31e8391cabf5395c451e4a019e48377b26526a87f7fb51ad670034350e3d4
description: Use this service to cancel claim loss and expense payments.
products:
  - Insurance
release: "264"
---
# InsClaimItemService:cancelPayments

Use this service to cancel claim loss and expense payments.

This service:

- Updates the status of claim payment records to Cancelled.
- Creates offsetting tracking entries that effectively remove the payment from claim financials and policy term standings.

Class: `InsClaimItemService`

Method: `cancelPayments`

## How It Works

1. When a user clicks **Cancel** for one or more payment details on a claim’s **Financials** tab, an internal service called `InsClaimItemService: invokeInitiateCancelPaymentIP` initiates the cancellation process.
2. The `InsClaimItemService: invokeInitiateCancelPaymentIP` internal service, which relies on a `ClaimInitiateCancelPaymentIP` custom setting and integration procedure that you configure, invokes `InsClaimItemService: cancelPayments`.
    
    To learn how to configure the `ClaimInitiateCancelPaymentIP` custom setting and integration procedure, see [Configure the Cancel Payment Action](https://help.salesforce.com/s/articleView?id=ind.insurance_configure_the_cancel_payment_action_619550.htm&release=264.0.0&type=5 "Configure your org with custom settings and an integration procedure to support canceling the payment made for a payment detail record.").
3. The `InsClaimItemService: cancelPayments` service parses the `itemIds` or `paymentIds` provided, fetches corresponding data, and queries the corresponding `ClaimCoveragePaymentDetail` or `ClaimPaymentSummary` records.
    
    The service generates an error if:
    
    - Any `lineItemIds` are missing for `ClaimCoveragePaymentDetail` records that are part of a linked payment.
    - Any of the `ClaimCoveragePaymentDetail` records aren't paid.
4. The service updates the status of `ClaimCoveragePaymentDetail` records to `Cancelled` unless you enter a different value for the `status` remote option.
5. The service creates `ClaimCoveragePaymentDetail` records that are equal and opposite versions of the original ones. The new records have:
    
    - Status set to `Reverted`.
    - Negative `Amount` values.
6. The service reverts applicable Deductible, Copay, Coinsurance, or Out of Pocket Maximum power attribute amounts, and creates corresponding term tracking entries.
7. The service updates `ClaimPaymentSummary` records based on the `groupPayments` input. It:
    
    - Sets `Payment Status` to `Cancelled` unless you enter a different value for the `status` remote option.
    - Sets `Cancellation Date` to the date and time of the cancellation.
8. The service reverts applicable Rolling, Lifetime, and Calendar Limit power attribute amounts, and creates corresponding term tracking entries.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d329634e275">
              <p style="margin-bottom:0;">Remote Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d329634e281">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d329634e275 ">
              <p style="margin-bottom:0;"><code>itemIds</code> or <code>paymentIds</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d329634e281 ">
              <p>Required. </p>
              <p>A list of payment details or payment
                summaries to cancel. Specify either <code>itemIds</code> or
                <code>paymentIds</code>, not both.
              </p>
              <p>For <code>itemIds</code>, specify a list of
                <code>ClaimCoveragePaymentDetail</code> IDs.
              </p>
              <p style="margin-bottom:0;">For
                <code>paymentIds</code>, specify a list of
                <code>ClaimPaymentSummary</code> IDs.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d329634e275 ">
              <p style="margin-bottom:0;">
                <code>groupPayments</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d329634e281 ">
              <p>Required.</p>
              <p>Whether to group payments by recipient when
                processing multiple loss or expense line items. </p>
              <ul>
                <li>
                  <p>If <code>true</code> (the default), the service creates a single
                    ClaimPaymentSummary record per recipient for multiple line item
                    payments.</p>
                </li>

                <li>
                  <p>If <code>false</code>, the service creates a single
                    ClaimPaymentSummary record per line item.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d329634e275 ">
              <p style="margin-bottom:0;">
                <code>status</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d329634e281 ">
              <p>Optional.</p>
              <p style="margin-bottom:0;">The status value to set for each canceled
                <code>ClaimCoveragePaymentDetail</code> or
                <code>ClaimPaymentSummary</code>. The default value is
                <code>Cancelled</code>.
              </p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

Here's the format of the input JSON if you use `itemIds`:

```json
{
    "groupPayments": <Boolean>,
    "itemIds": [
        {
            "Id" : <Id>
        },
        {
            "Id" : <Id>
        }
    ]
}
```

Here's an example of the input JSON with `itemIds`:

```json
{
    "groupPayments": true,
    "itemIds": [
        {
            "Id" : "01t000000000000003"
        },
        {
            "Id" : "01t000000000000004"
        }
    ]
}
```

Here's the format of the input JSON if you use `paymentIds`:

```json
{
    "groupPayments": <Boolean>,
    "paymentIds": [
        {
            "Id" : <Id>
        },
        {
            "Id" : <Id>
        }
    ]
}
```

Here's an example of the input JSON with `paymentIds`:

`{     "groupPayments": false,     "paymentIds": [         {             "Id" : "0l8RN0000000000005"         },         {             "Id" : "0l8RN0000000000006"         }     ] }`

## Output JSON

There's no output JSON associated with this service.