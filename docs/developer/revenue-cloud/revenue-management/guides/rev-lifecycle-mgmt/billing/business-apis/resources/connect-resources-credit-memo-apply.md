---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aec77719d4aa8e3a0e77bb5caef8046d45d63af68076f4c6cc5b78d6a4f385f6
title: Apply Credit Memo (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/resources/connect-resources-credit-memo-apply.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-credit-memo-apply.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ff017e2a4b886cd5634256221e033a1a0c5fa5a95340b533605dae91ee17b51c
products:
  - Revenue Cloud
---

# Apply Credit Memo (POST)

Adjust or correct already issued invoices by applying an existing credit memo to an invoice.

Specify the credit memo ID and the amounts to be applied, with the total of all applied amounts not exceeding the credit memo's balance.

The credit amount for each invoice can’t surpass the original charge or adjustment amount, and the overall credit amount must not exceed the invoice's outstanding balance. The exceptions include any taxes calculated by an external service.

For example, your organization sold 10 tablets at US$500 each, totaling $5000, to a vendor who later reported that 6 tablets were defective. Your accounts receivable team creates a $3000 credit memo by using the standalone Credit Memo API. Additionally, the team applies this credit to the original invoice by using the Apply Credit Memo API.

When the [credit application level is Invoice Line](https://help.salesforce.com/s/articleView?id=ind.billing_setup_credit_memo_features_enable.htm), this API applies the credit memo amount to all invoice lines starting from the highest amount until the full credit is applied or all lines are settled.

## Special Access Rules

You need the Credit Memo Operations User permission set to use this API.

## Resource


```nolang
/commerce/invoicing/credit-memos/{creditMemoId}/actions/apply
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/commerce/invoicing/credit-memos/{50gSG0000000XATYA2}/actions/apply
```

## Available Version

62.0

## HTTP Methods

POST

## Path Parameter for POST

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`creditMemo​Id`|String|ID of the credit memo record.|Required|62.0|

## Request Body for POST

**JSON Example**


```nolang
{
  "applications": [
    {
      "appliedToId": "3ttxx000000003FAAQ",
      "amount": 10,
      "description": "Apply to invoice for refund",
      "effectiveDate": "2024-07-01"
    },
    {
      "appliedToId": "3ttxx0000000001AAA",
      "amount": 100
    }
  ]
}
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`applications`|[Credit Memo Apply Application Input](https://developer.salesforce.com/docs/revenue/revenue-management/requests/connect-requests-credit-memo-apply-application-input.md)[]|List of one or more applications to apply the credit memo for. Each application represents an invoice that’s credited by using the balance of the specified credit memo.|Required|62.0|

## Response Body for POST

[Credit Memo Apply List](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-credit-memo-apply-list-output.md)

