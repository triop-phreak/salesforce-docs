---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 47fc3c17c6864f17ba8b4657989447c05bd33ad7f97faee832b8a71d69a316f9
title: CreditMemoLineApply Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/apex-reference/ns-connectapi/creditmemolineapply/apex-connectapi-creditmemolineapply-static-methods.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-connectapi-creditmemolineapply-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d758b1e9175f297b1804fb085a662a1e15e62abaca2c03ca9d1894fc5b5849eb
products:
  - Revenue Cloud
---

# CreditMemoLineApply Class

Manage credit memo line applications by using the CreditMemoLineApply class.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_classes_connect_api.htm)

## CreditMemoLineApply Methods

These methods are for `CreditMemoLineApply`. All methods are static.

-   **[applyCreditMemoLines(CreditMemoLineApplyInput, creditMemoLineId)](#applycreditmemolinescreditmemolineapplyinput-creditmemolineid)**  


    Adjust or correct already issued invoices by applying an existing credit memo line to an invoice line.

-   **[unapplyCreditMemoLines(CreditMemoLineUnapplyInput, creditMemoLineInvoiceLineId)](#unapplycreditmemolinescreditmemolineunapplyinput-creditmemolineinvoicelineid)**  


    Unapply a credit memo line from an invoice line and return the invoice line and the credit memo line to their pre-application states.


### `applyCreditMemoLines(CreditMemoLineApplyInput, creditMemoLineId)`

Adjust or correct already issued invoices by applying an existing credit memo line to an invoice line.

#### API Version

62.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CreditMemoLineAppliedResponse applyCreditMemoLines(ConnectApi.CreditMemoLineApplyInput CreditMemoLineApplyInput, String creditMemoLineId)`



#### Parameters

**_CreditMemoLineApplyInput_**

Type: [ConnectApi.CreditMemoLineApplyInput](https://developer.salesforce.com/docs/revenue/revenue-management/input-classes/apex-connectapi-input-credit-memo-line-apply.md)

Input representation of the details of the request to apply a credit memo line to an invoice line.

**_creditMemoLineId_**

Type: String

ID of the credit memo line record.

#### Return Value

Type: [ConnectApi.CreditMemoLineAppliedResponse](https://developer.salesforce.com/docs/revenue/revenue-management/output-classes/apex-connectapi-output-credit-memo-line-applied.md)

#### Usage

You need the Credit Memo Operations User permission set to use this method.

### `unapplyCreditMemoLines(CreditMemoLineUnapplyInput, creditMemoLineInvoiceLineId)`

Unapply a credit memo line from an invoice line and return the invoice line and the credit memo line to their pre-application states.

#### API Version

62.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CreditMemoLineUnappliedResponse unapplyCreditMemoLines(ConnectApi.CreditMemoLineUnapplyInput CreditMemoLineUnapplyInput, String creditMemoLineInvoiceLineId)`



#### Parameters

**_CreditMemoLineUnapplyInput_**

Type: [ConnectApi.CreditMemoLineUnapplyInput](https://developer.salesforce.com/docs/revenue/revenue-management/input-classes/apex-connectapi-input-credit-memo-line-unapply.md)

Input representation of the details of the request to unapply a credit memo line from an invoice line.

**_creditMemoLineInvoiceLineId_**

Type: String

ID of the credit memo line invoice line record.

#### Return Value

Type: [ConnectApi.CreditMemoLineUnappliedResponse](https://developer.salesforce.com/docs/revenue/revenue-management/output-classes/apex-connectapi-output-credit-memo-line-unapplied.md)

#### Usage

You need the Credit Memo Operations User permission set to use this method.

