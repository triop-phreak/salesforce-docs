---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ec4acbc4a56d8162fc3ba5754d51bdb80eab2de7f6c0ece6bf5980e0c137736d
title: Invoice Ingestion Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/requests/connect-requests-invoice-ingestion-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-invoice-ingestion-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 965b3648e3862b0663b414e06402b9cf50cfce308dcd80342ba687aef5cd4945
products:
  - Revenue Cloud
---

# Invoice Ingestion Input

Input representation of the details of the invoice to be processed. The details include the tax processing status, user preferences for tax callouts, and associated object graph representation.

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`correlation​Id`|String|Splunk correlation ID to track the messages that are related to the request and are logged in Splunk by the different services involved in the request. If the ID isn’t specified, the service creates a random Universally Unique Identifier (UUID).|Optional|63.0|
|`graph`|[Object Graph Input](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/connect_requests_object_graph_input.htm)|Graph that represents the invoice structure for invoice ingestion or generation. The supported Graph attribute types for invoice ingestion are Account, Contact, Invoice, InvoiceLine, InvoiceLineTax, and InvoiceAddressGroup. See [Graph Record for Invoice Ingestion](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-graph-record-input.md).|Required|63.0|
|`should​CalculateTax`|Boolean|Indicates whether the estimated tax must be calculated for the ingested invoice (`true`) or not (`false`). The default value is `false`.|Optional|63.0|
|`taxCalculation​Status`|String|Status of the tax calculation, which is saved on the invoice line. Valid values are `Estimated`, `Pending`, or `Posted`. The default value is `Pending`.|Optional|63.0|

