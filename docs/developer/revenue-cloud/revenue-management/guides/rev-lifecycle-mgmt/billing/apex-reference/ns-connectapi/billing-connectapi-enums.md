---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 71a2991eec65a75d8a7cbac938547183bbbd2c7c23dd0652c442ef3121a7f5d0
title: ConnectApi Enums
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/apex-reference/ns-connectapi/billing-connectapi-enums.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/billing-connectapi-enums.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 43732667760894a2301341e08f0c0e8c0422744e4d910086c4ba45542ada30ce
products:
  - Revenue Cloud
---

# ConnectApi Enums

Enums specific to the `ConnectApi` namespace.

`ConnectApi` enums inherit all properties and methods of Apex enums.

Enums are not versioned. Enum values are returned in all API versions.

|Enum|Description|
|----|-----------|
|`ConnectApi.InvoiceAction`|Type of invoice to be created.|
|`ConnectApi.TaxStrategyEnum`|Tax strategy to be applied across invoice lines. You can override the tax strategy at the individual invoice line level or at the tax line level.|
|`ConnectApi.CreditMemoTypeEnum`|Type of credit memo to be created. Valid values are `Posted` and `Draft`. Specify `Draft` as a value in your request to create draft credit memos.|
|`ConnectApi.StandaloneTaxStrategyEnum`|Specifies how tax lines must be created for the standalone credit memos.|
|`ConnectApi.SequenceResponseStatusEnum`|Status of the sequence policy assignment.|
|`ConnectApi.StatusEnum`|The status of sequence reconciliation API request. Valid values are `Submitted` or `NotSubmitted`.|

ConnectApi.InvoiceAction values:

-   `Draft`
-   `Posted`

ConnectApi.TaxStrategyEnum values:

-   `Ignore`—Specifies that the creation of tax lines must be ignored.
-   `ManualOverride`—Specifies that the provided tax values must be considered for taxes.
-   `CopyFromInvoiceLine`—Specifies that tax values must be copied from the invoice line.
-   `Calculate`—Specifies that tax must be calculated by using the API.

ConnectApi.StandaloneTaxStrategyEnum values:

-   `Ignore`—Specifies that the creation of tax lines must be ignored.
-   `Manual Override`—Specifies that the provided tax values must be considered for taxes.
-   `Calculate`—Specifies that tax must be calculated by using the API.

ConnectApi.SequenceResponseStatusEnum values:

-   `PartialSuccess`
-   `Success`
-   `Failed`

