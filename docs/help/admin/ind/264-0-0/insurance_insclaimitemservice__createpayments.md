---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 18103132bddf2918011aaa1706b919eff99f95aa7168e1a2141cbb017e1233f9
title: InsClaimItemService:createPayments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insclaimitemservice__createpayments.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimitemservice__createpayments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d8bfc2d8d0ad494b0eb6a18ba3a3add7cdf58a460efed880959154a0cb600946
description: Use this service to create and save claim payment records based on the line item IDs and the groupPayments option.
products:
  - Insurance
release: "264"
---
# InsClaimItemService:createPayments

Use this service to create and save claim payment records based on the line item IDs and the `groupPayments` option.

Class: `InsClaimItemService`

Method: `createPayments`

## How It Works

Depending on the claim payment Id, the service either creates a Vlocity payment or a Salesforce payment.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_important.png)

Important

Salesforce Data Model support is available from the Insurance Summer '21 release onward.

_Salesforce Data Model_

1. The service parses the line item Ids and queries the corresponding `ClaimCoveragePaymentDetail` records.
2. Depending on the input of the `groupPayments` option, the service creates and saves the `ClaimPaymentSummary` records.
3. The service updates the following parameters in the `ClaimCoveragePaymentDetail` records:
    
    - Sets the `ClaimPaymentSummary.Id`.
    - Sets the `status` as paid unless you enter a different value for this remote option.
4. The service updates the related `ClaimCoverage` ReserveAmounts (Loss/Expense) and the `ClaimCoverageReserveDetail`, if any.
5. It then creates and saves the `ClaimCoverageReserveAdjustments` to track changes in the reserve amounts against the paid amounts.

_Vlocity Data Model_

1. The service parses the transaction Ids and queries the corresponding `InsClaimReserveTransaction__c` records.
2. Depending on the input of `groupPayments`, the service then creates and saves the `ClaimPayment__c records`.
3. The service updates the `InsClaimReserveTransaction__c` records with the Payment Id.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d313216e196">
              <p style="margin-bottom:0;">Remote Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d313216e202">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d313216e196 ">
              <p style="margin-bottom:0;">
                <code>groupPayments</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d313216e202 ">
              <p>Required.</p>
              <p>If "true", it creates a
                single&nbsp;<code>ClaimPayment__c</code>&nbsp;or <code>ClaimPaymentSummary</code>
                record per recipient for multiple line item payments. </p>
              <p style="margin-bottom:0;">If
                "false", it creates a single record per line item. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d313216e196 ">
              <p style="margin-bottom:0;">
                <code>transactionIds</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d313216e202 ">
              <p>Required.</p>
              <p style="margin-bottom:0;">The list of transaction Ids. The service uses
                these transaction Ids to query the
                corresponding&nbsp;<code>InsClaimReserveTransaction__c</code>&nbsp;records. This
                remote option is applicable only for the Vlocity Data Model.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d313216e196 ">
              <p style="margin-bottom:0;">
                <code>itemIds</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d313216e202 ">
              <p>Required.</p>
              <p>The list of item Ids. The service uses these
                item Ids to query the
                corresponding&nbsp;<code>ClaimCoveragePaymentDetail</code>&nbsp;records. This
                remote option is applicable only for the Salesforce Data Model.
              </p>
              <p style="margin-bottom:0;">See also: <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimitemservice__invokeinitiatepaymentip.htm&amp;release=264.0.0&amp;type=5" title="Use this service to initiate loss or expense payments.">InsClaimItemService:invokeInitiatePaymentIP</a>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d313216e196 ">
              <p style="margin-bottom:0;">
                <code>status</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d313216e202 ">
              <p>Optional. </p>
              <p style="margin-bottom:0;">The status for the
                <code>ClaimCoveragePaymentDetail</code> paid. It defaults as paid if the
                value isn’t set. This remote option is applicable only for the Salesforce
                Data Model.
              </p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

Here's the format of input JSON:

Vlocity Data Model

```json
{ 
    "groupPayments": <Boolean>,
    "transactionIds": [<Id>, <Id>]
}
```

Salesforce Data Model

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

Here's an example of the input JSON:

Vlocity Data Model

```json
{ 
    "groupPayments": false,
    "transactionIds": ["01t000000000000001", "01t000000000000002"]
}
```

Salesforce Data Model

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

## Output JSON

Creates and saves the claim payment records.