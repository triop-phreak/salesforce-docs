---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ee1f18a6b09def65925feef41b1f136469418927ae4487a7cb8603e28206ed4a
title: ConnectApi Enums
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/industries/connectapi-enums.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connectapi-enums.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 13dd08ffe87dd9091fb76b062d6eec2e3e62a90c91bd9b84fed866517959d06e
products:
  - Financial Services
---

# `ConnectApi` Enums

Enums specific to the `ConnectApi` namespace and Industries features.

`ConnectApi` enums inherit all properties and methods of Apex enums.

Enums are not versioned. Enum values are returned in all API versions. Clients should handle values they don't understand gracefully.

|Enum|Description|
|----|-----------|
|`ConnectApi.​EthocaAlertOutcome`|Type of Ethoca alert outcome.<ul><li>`AccountSuspended`</li><li>`InProgress`</li><li>`NotFound`</li><li>`NotProvided`</li><li>`Other`</li><li>`PartiallyStopped`</li><li>`PreviouslyCancelled`</li><li>`PreviouslyRefunded`</li><li>`Resolved`</li><li>`ShipperContacted`</li><li>`Stopped`</li><li>`TooLate`</li><li>`UnresolvedDispute`</li></ul>|
|`ConnectApi.​EthocaAlertRefundStatus`|Type of Ethoca alert refund status.<ul><li>`NotRefunded`</li><li>`NotSettled`</li><li>`Refunded`</li></ul>|
|`ConnectApi.​EthocaEventType`|Type of Ethoca event.<ul><li>`AlertOutcomeUpdated`</li><li>`BatchProcessed`</li></ul>|
|`ConnectApi.​RecordAlertSourceTypeEnum`|Type of source system.<ul><li>`Apex`</li><li>`Internal`</li></ul>|
|`ConnectApi.​RecordAlertSeverityType`|Type of severity.<ul><li>`Error`</li><li>`Info`</li><li>`Warning`</li></ul>|

