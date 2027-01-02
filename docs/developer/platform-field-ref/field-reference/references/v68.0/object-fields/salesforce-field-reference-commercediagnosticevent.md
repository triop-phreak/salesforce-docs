---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4c7ae7b6100dc5ba2ebf6583ca3ddc47926cdb7dc656be473fd936579863b960
title: CommerceDiagnosticEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-commercediagnosticevent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-commercediagnosticevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c68fe8bebaf79b61f6acb49c7a0c2189f8b2b10c3a09a6cdef437a3657b8ccf7
products:
  - Salesforce Platform
---

# CommerceDiagnosticEvent

Tracks checkout, pricing, search, and other activity within your Commerce implementation to monitor events and diagnose issues. This object is available in API version 49.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see CommerceDiagnosticEvent in the *Platform Events Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`B2bEdition`|B2B Edition|string| |50| | |
|`B2bVersion`|B2B Version|string| |50| | |
|`BrowserDeviceType`|Browser Device Type|int|9| | | |
|`ContextId`|Context ID|string| |32| | |
|`ContextId2`|Second Context ID|string| |32| | |
|`ContextMap`|Context Map|string| |1024| | |
|`CorrelationId`|Correlation ID|string| |32| | |
|`Count`|Count|int|9| | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EffectiveAccountId`|Effective Account ID|string| |32| | |
|`ErrorCode`|Error Code|string| |50| | |
|`ErrorMessage`|Error Message|string| |512| | |
|`EventDate`|Event Date|datetime| | | | |
|`EventIdentifier`|Event Identifier|string| |80| | |
|`EventUuid`|Event UUID|string| |36| | |
|`IsRetry`|Is Retry|boolean| | | | |
|`Operation`|Operation|string| |50| | |
|`OperationStage`|Operation Stage|string| |50| | |
|`OperationState`|Operation State|string| |50| | |
|`OperationStatus`|Operation Status|string| |50| | |
|`OperationTime`|Operation Elapsed Time|int|9| | | |
|`OsVersion`|OS Version|int|9| | | |
|`RelatedEventIdentifier`|Related Event Identifier|string| |80| | |
|`ReplayId`|Replay ID|string| |1000| | |
|`ServiceName`|Service Name|string| |50| | |
|`UserId`|User ID|reference| |18| | |
|`Username`|Username|string| |80| | |
|`WebStoreId`|Store ID|string| |32| | |
|`WebStoreType`|Store Type|string| |50| | |

