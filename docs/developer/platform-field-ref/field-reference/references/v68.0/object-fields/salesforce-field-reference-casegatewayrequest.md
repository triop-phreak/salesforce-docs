---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d815a18c773e5cc38d09ce686b0acf8763cc886543ecff2b7d4fcee40a0ce847
title: CaseGatewayRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-casegatewayrequest.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-casegatewayrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e85f92e46acda030d93048d6dbc12b2b0c3168575bad64d24b8712e0130b7622
products:
  - Salesforce Platform
---

# CaseGatewayRequest

Holds the JSON output from the flows and serves as an endpoint for integration with backend systems. It records the data interchange between the integrated systems.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see CaseGatewayRequest in the *Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CaseId`|Case ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Case Gateway Request ID|id| |18| | |
|`IntegrationPayload`|Integration Payload|textarea| |32000| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`SourceSystem`|Source System|string| |255| | |
|`SourceSystemIdentifier`|Source System Identifier|string| |255| | |
|`StatusCode`|Status Code|string| |100| | |
|`StatusMessage`|Status Message|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

