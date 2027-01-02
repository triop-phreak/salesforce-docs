---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fb1b17ef1fc67b9565f889cdd32d54f3cc1f395a24ee4c52c7b72e951a6c5043
title: ConnectApi.TaxDetailsResponse
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-tax-details-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-tax-details-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f6f595dbdde05d57d14a7ef15d260f04d24609d4b03c95deb841905ab198faff
products:
  - Salesforce Platform
---

# ConnectApi.TaxDetailsResponse

Tax details for each line item in a tax line item output.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`exemptAmount`|Double|Amount of the line item that is exempt from taxation.|55.0|
|`exemptReason`|String|The reason that any tax exemption applied to the line item.|55.0|
|`imposition`|[`ConnectApi.​TaxImposition​Response`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-tax-imposition-output.md)|The business justification for applying tax to a line item.|55.0|
|`jurisdiction`|[`ConnectApi.​TaxJurisdiction​Response`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-tax-jurisdiction-output.md)|Business address used to calculate the tax rate for the line item.|55.0|
|`rate`|Double|Tax rate for the line item.|55.0|
|`tax`|Double|Total amount of tax on the line item.|55.0|
|`taxId`|String|ID for the type of tax applied to the line item.|55.0|
|`taxableAmount`|Double|Amount of line item that can be taxed.|55.0|

