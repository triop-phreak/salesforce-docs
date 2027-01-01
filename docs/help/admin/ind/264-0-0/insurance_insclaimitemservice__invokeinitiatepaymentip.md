---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 23644c4afd3453d36e32781fdad193fe6fd5576db101c9a3edc996eecdd53b28
title: InsClaimItemService:invokeInitiatePaymentIP
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insclaimitemservice__invokeinitiatepaymentip.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimitemservice__invokeinitiatepaymentip.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4495a6ac3e78e1e84f51afe091674d41a00c3ac98754caab2deb7391a574389f
description: Use this service to initiate loss or expense payments.
products:
  - Insurance
release: "264"
---
# InsClaimItemService:invokeInitiatePaymentIP

Use this service to initiate loss or expense payments.

Class: `InsClaimItemService`

Method: `invokeInitiatePaymentIP`

## How It Works

This service is triggered in these scenarios:

- When you click Pay on each Loss/Expense line item (for per line payment) in the Claim Financials tab.
- When you click Pay Selected Items (for multiple line payments) in the Claim Financials tab.

1. The service parses the received Ids.
2. The service checks if the Ids are Vlocity's `ClaimLineItem__c` or Salesforce's `ClaimCoveragePaymentDetail`.
3. It then checks if the line items are of the same type (loss/expense) and in the same currency (if you have enabled multiple currencies in the org). The service throws an error if the validation fails or proceeds to the next step if the validation succeeds.
4. The service calculates the sum of the line items and then checks the total amount against all applicable LIMIT Power Attributes of the Policy/Claim, if any.
5. The service invokes the integration procedure defined under Custom Setting → Insurance Configuration Setup → ClaimInitiatePaymentIP.
    
    You can customize the Integration Procedure. The default integration procedure follows this workflow in the Salesforce Data Model:
    
    - Performs a RemoteAction call to [InsClaimItemService:createPayments](https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimitemservice__createpayments.htm&release=264.0.0&type=5 "Use this service to create and save claim payment records based on the line item IDs and the groupPayments option.").
    - Saves the LIMITs Power Attributes (Policy Terms Tracking Entry) records.
    
    To use a financial authorization workflow, you add a remote action to the Integration Procedure and configure it to call `InsClaimItemService: claimCoverageValuation`.
    
    Error Handling
    
    If you want to configure any business rules to run between when a user clicks the Pay button and when the payment is processed, you can configure a `Response Action` step in the Integration Procedure. Use `errorMessage` as the Key and the `description` of the error message as the Value. If the error message is thrown before the createPayments Remote Action, then that error message is thrown to the user via a Toast Message on the Claims Financials page.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d269323e170">
              <p style="margin-bottom:0;">Remote Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d269323e176">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d269323e170 ">
              <p style="margin-bottom:0;">
                <code>itemIds</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d269323e176 ">
              <p style="margin-bottom:0;">A list of <code>ClaimLineItem__c</code> Ids (Vlocity Data Model) or <code>ClaimCoveragePaymentDetail</code> Ids (Salesforce Data Model). </p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

Here's the format of the input JSON:

```json
{ 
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

```json
{ 
    "itemIds": [
        {
            "Id" : "01t000000000000001"
        },
        {
            "Id" : "01t000000000000002"
        }
    ]
}
```

## Output JSON

- The service throws an exception message if the type/currency isn’t the same.
- The service throws an exception message if the total amount exceeds any applicable LIMIT Power Attribute defined in the policy/claim.

## See Also

- [InsClaimItemService:claimCoverageValuation](https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimitemservice_claimcoveragevaluation.htm&release=264.0.0&type=5 "Use this service to verify that users have the authority to pay or approve amounts in different types of financial activities.")