---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6f075d6ffac3ac44e7160149b16fbf5bc58c7632766f038569d42996b88275e1
title: On-Demand Document Generation Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/requests/connect-requests-on-demand-doc-gen-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-on-demand-doc-gen-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 14990f2016b07a72f8ca11620f6d468a581f12470591efe4f6d44e6e877a0aed
products:
  - Revenue Cloud
---

# On-Demand Document Generation Input

Input representation of the details to generate a comprehensive on-demand document for specified record types.

## JSON Example


```nolang
{
  "recordId": "3ttasd98776266777",
  "shouldForceRegenerate": true,
  "documentTemplateId": "0694x000000XyzABC",
  "documentTitle": "DOC-00000012",
  "tokenData": "{\"InvoiceLines\":{\"StartDate\":\"02/21/2025\",\"IsUsageBasedInvoiceLine\":false,\"UnitPrice\":\"$7.99\",\"ProductName\":\"Mouse\",\"UsageProductId\":\"01tSG00000BHFPSYA5\",\"Subtotal\":\"$7.99\",\"Quantity\":\"1\",\"Tax\":\"$0.00\",\"Id\":\"5TVSG000000DU3V4AW\",\"CurrencyIsoCode\":\"USD\",\"EndDate\":\"02/21/2025\"},\"NetCreditsApplied\":\"$0.00\",\"CompanyEmail\":\"rsamantaray@salesforce.com\",\"CompanyState\":\"CA\",\"DocumentNumber\":\"DOC-000000001\",\"SubTotal\":\"$7.99\",\"CompanyStreet\":\"1 Market St\",\"CompanyName\":\"260.1\",\"TotalAmnt\":\"$7.99\",\"TotalTax\":\"$0.00\",\"InvoiceDueDate\":\"10/08/2025\",\"CompanyPostalCode\":\"94105\",\"InvoiceDate\":\"09/08/2025\",\"CompanyCity\":\"San Francisco\",\"CompanyCountry\":\"US\",\"AccountName\":\"Sonia BAT Account\"}"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`documentTemplateId`|String|Document template ID to use for PDF generation. The document template must be active with UsageType as `INVOICE`. If you don't specify this value, the system auto-resolves by using the default template.|Optional|66.0|
|`documentTitle`|String|Custom title for the generated document. If you don't specify a value, the value is auto-generated.|Optional|66.0|
|`recordId`|String|Record ID of the object the document is generated for. You can specify invoice ID only.|Required|66.0|
|`shouldForceRegenerate`|Boolean|Indicates whether to regenerate the document (`true`) or not (`false`). If set to `true`, this API generates a document, replacing any existing ones. If set to `false`, this API skips the generation of document if invoice already has an associated document. The default value is `false`.|Optional|66.0|
|`tokenData`|String|Token data to generate the document.|Optional|66.0|

