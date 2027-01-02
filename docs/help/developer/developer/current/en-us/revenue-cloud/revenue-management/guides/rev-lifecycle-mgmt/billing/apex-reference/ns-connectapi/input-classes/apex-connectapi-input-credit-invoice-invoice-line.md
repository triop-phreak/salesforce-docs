---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cdb6a722b3405793bc92252431e9f7d26e59400686988dd35545cc1324a47662
title: ConnectApi.CreditInvoiceInvoiceLine
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-credit-invoice-invoice-line.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-connectapi-input-credit-invoice-invoice-line.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9256617818a8af0537bf15a5d8b279f7124fe076f8bfd24e20330e9955d30f2b
products:
  - Revenue Cloud
---

# ConnectApi.CreditInvoiceInvoiceLine

Input representation of the details of the invoice lines to be credited.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`addresses`|[ConnectApi.CreditMemoAddressesInputRequest](https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-connectapi-input-credit-memo-addresses.md)|Addresses to be created manually for this invoice line and the overridden tax lines. These addresses are only applicable if this invoice line is using the `ManualOverride` tax strategy.|Optional|62.0|
|`amountToCredit`|Double|Amount to be credited from this invoice line.|Required|62.0|
|`invoiceLineId`|String|ID of the invoice line record to be credited. The invoice line ID must be related to the invoice ID specified in the API request.|Required|62.0|
|`isTaxOnlyCredit`|Boolean|Indicates whether the applicable tax amount is credited for the charge or adjustment amount (`true`), or the applicable tax amount is credited along with the charge or adjustment amount (`false`). The default value is `false`.|Optional|62.0|
|`taxEffectiveDate`|String|Date when the tax takes effect and the invoice line is credited.|Optional|62.0|
|`taxStrategy`|`ConnectApi.TaxStrategyEnum`|Tax strategy for crediting the invoice line. This tax strategy takes precedence over the `taxStrategy` property value specified in the [Credit Invoice Input](https://developer.salesforce.com/docs/business-apis/requests/connect-requests-credit-invoice-input.md).|Optional|62.0|
|`taxes`|List\<[ConnectApi.CreditInvoiceInvoiceLineTax](https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-connectapi-input-credit-invoice-invoice-line-tax.md)>|List of tax lines to be created manually for this invoice line.|Required if the `taxStrategy` property value is `ManualOverride`.|62.0|

taxStrategy values:

-   `Ignore`—Specifies that the creation of tax lines must be ignored.
-   `ManualOverride`—Specifies that the provided tax values must be considered for taxes.
-   `CopyFromInvoiceLine`—Specifies that tax values must be copied from the invoice line.
-   `Calculate`—Specifies that tax must be calculated by using the API.

