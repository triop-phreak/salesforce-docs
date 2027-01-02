---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 32527c569152b91c211edc80b1c9be205c5e7f91e423ae01e0e18b45d1c58acd
title: CreditMemoApply Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/apex-reference/ns-connectapi/creditmemoapply/apex-connectapi-creditmemoapply-static-methods.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-connectapi-creditmemoapply-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a016ce235a37c6105b500bd27c99a73efe68801f5a69eaf3480db69f69570c03
products:
  - Revenue Cloud
---

# CreditMemoApply Class

Manage credit memo applications by using the CreditMemoApply class.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_classes_connect_api.htm)

## CreditMemoApply Methods

These methods are for `CreditMemoApply`. All methods are static.

-   **[applyCreditMemos(CreditMemoApplyInput, creditMemoId)](#applycreditmemoscreditmemoapplyinput-creditmemoid)**  


    Adjust or correct already issued invoices by applying an existing credit memo to an invoice.

-   **[unapplyCreditMemos(CreditMemoUnapplyInput, creditMemoInvApplicationId)](#unapplycreditmemoscreditmemounapplyinput-creditmemoinvapplicationid)**  


    Unapply a credit memo from an invoice and return the invoice and the credit memo to their pre-application states.


### `applyCreditMemos(CreditMemoApplyInput, creditMemoId)`

Adjust or correct already issued invoices by applying an existing credit memo to an invoice.

#### API Version

62.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ApplyCreditResults applyCreditMemos(ConnectApi.CreditMemoApplyInputRequest CreditMemoApplyInput, String creditMemoId)`



#### Parameters

**_CreditMemoApplyInput_**

Type: [ConnectApi.CreditMemoApplyInputRequest](https://developer.salesforce.com/docs/revenue/revenue-management/input-classes/apex-connectapi-input-credit-memo-apply.md)

Input representation of the request to apply a credit memo to an invoice.

**_creditMemoId_**

Type: String

ID of the credit memo record.

#### Return Value

Type: [ConnectApi.ApplyCreditResults](https://developer.salesforce.com/docs/revenue/revenue-management/output-classes/apex-connectapi-output-credit-memo-apply-list-output.md)

#### Usage

Specify the credit memo ID and the amounts to be applied, with the total of all applied amounts not exceeding the credit memo's balance.

The credit amount for each invoice can’t surpass the original charge or adjustment amount, and the overall credit amount must not exceed the invoice's outstanding balance. The exceptions include any taxes calculated by an external service.

For example, your organization sold 10 tablets at US$500 each, totaling $5000, to a vendor who later reported that 6 tablets were defective. Using this method, your accounts receivable team creates a $3000 credit memo and applies this credit to the original invoice.

### `unapplyCreditMemos(CreditMemoUnapplyInput, creditMemoInvApplicationId)`

Unapply a credit memo from an invoice and return the invoice and the credit memo to their pre-application states.

#### API Version

62.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.UnapplyCreditResult unapplyCreditMemos(ConnectApi.CreditMemoUnapplyInputRequest CreditMemoUnapplyInput, String creditMemoInvApplicationId)`



#### Parameters

**_CreditMemoUnapplyInput_**

Type: [ConnectApi.CreditMemoUnapplyInputRequest](https://developer.salesforce.com/docs/revenue/revenue-management/input-classes/apex-connectapi-input-credit-memo-unapply.md)

Input representation of the request to unapply a credit memo from an invoice.

**_creditMemoInvApplicationId_**

Type: String

ID of the credit memo invoice application.

#### Return Value

Type: [ConnectApi.UnapplyCreditResult](https://developer.salesforce.com/docs/revenue/revenue-management/output-classes/apex-connectapi-output-credit-memo-unapply-output.md)

#### Usage

Use this method if an error occurred when a credit is issued. For example, if an incorrect credit memo is applied to an invoice, or if a credit memo is created for an incorrect amount, use this method to unapply the credit memo.

