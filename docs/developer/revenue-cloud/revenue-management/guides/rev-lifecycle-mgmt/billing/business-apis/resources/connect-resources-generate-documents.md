---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 24006f1f3590373ebec393e3c7cbcb2f4c257672e76244a431545beadf249c32
title: Generate On-Demand Invoice Document (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/resources/connect-resources-generate-documents.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-generate-documents.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fc905b71f2a8d5b7e9aae8f4f404b64a5be2b46c7020713995b68ac78ed6764a
products:
  - Revenue Cloud
---

# Generate On-Demand Invoice Document (POST)

Generate an invoice document for a record, and update any junction object record.

## Resource


```nolang
/revenue/billing/document/actions/generate
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/revenue/billing/document/actions/generate
```

## Available Version

66.0

## HTTP Methods

POST

## Request Body for POST

**JSON Example**


```nolang
{
  "recordId": "3ttasd98776266777",
  "shouldForceRegenerate": true,
  "documentTemplateId": "0694x000000XyzABC",
  "documentTitle": "DOC-00000012",
  "tokenData": "{\"InvoiceLines\":{\"StartDate\":\"02/21/2025\",\"IsUsageBasedInvoiceLine\":false,\"UnitPrice\":\"$7.99\",\"ProductName\":\"Mouse\",\"UsageProductId\":\"01tSG00000BHFPSYA5\",\"Subtotal\":\"$7.99\",\"Quantity\":\"1\",\"Tax\":\"$0.00\",\"Id\":\"5TVSG000000DU3V4AW\",\"CurrencyIsoCode\":\"USD\",\"EndDate\":\"02/21/2025\"},\"NetCreditsApplied\":\"$0.00\",\"CompanyEmail\":\"rsamantaray@salesforce.com\",\"CompanyState\":\"CA\",\"DocumentNumber\":\"DOC-000000001\",\"SubTotal\":\"$7.99\",\"CompanyStreet\":\"1 Market St\",\"CompanyName\":\"260.1\",\"TotalAmnt\":\"$7.99\",\"TotalTax\":\"$0.00\",\"InvoiceDueDate\":\"10/08/2025\",\"CompanyPostalCode\":\"94105\",\"InvoiceDate\":\"09/08/2025\",\"CompanyCity\":\"San Francisco\",\"CompanyCountry\":\"US\",\"AccountName\":\"Sonia BAT Account\"}"
}
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`documentTemplateId`|String|Document template ID to use for PDF generation. The document template must be active with UsageType as `INVOICE`. If you don't specify this value, the system auto-resolves by using the default template.|Optional|66.0|
|`documentTitle`|String|Custom title for the generated document. If you don't specify a value, the value is auto-generated.|Optional|66.0|
|`recordId`|String|Record ID of the object the document is generated for. You can specify invoice ID only.|Required|66.0|
|`shouldForceRegenerate`|Boolean|Indicates whether to regenerate the document (`true`) or not (`false`). If set to `true`, this API generates a document, replacing any existing ones. If set to `false`, this API skips the generation of document if invoice already has an associated document. The default value is `false`.|Optional|66.0|
|`tokenData`|String|Token data to generate the document.|Optional|66.0|

## Response Body for POST

[On-Demand Document Generation Response](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-on-demand-doc-gen-output.md)

