---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0ddb302d639543695839fb7814afa7ede73e5502cde16c2da2850afa9227ddf3
title: ConnectApi Enums
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/record-alerts/connectapi-enums.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connectapi-enums.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1620bc966418060f62302e9c9eb17b5ada1db3c8fba4d11d51602f353096e7f7
products:
  - Industry Solutions
---

# `ConnectApi` Enums

Enums specific to the `ConnectApi` namespace and Industries features.

`ConnectApi` enums inherit all properties and methods of Apex enums.

Enums are not versioned. Enum values are returned in all API versions. Clients should handle values they don't understand gracefully.

| Enum                                    | Description                                                                                                                                                                                                                                                                                                                                         |
| --------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ConnectApi.​EthocaAlertOutcome`        | Type of Ethoca alert outcome.<ul><li>`AccountSuspended`</li><li>`InProgress`</li><li>`NotFound`</li><li>`NotProvided`</li><li>`Other`</li><li>`PartiallyStopped`</li><li>`PreviouslyCancelled`</li><li>`PreviouslyRefunded`</li><li>`Resolved`</li><li>`ShipperContacted`</li><li>`Stopped`</li><li>`TooLate`</li><li>`UnresolvedDispute`</li></ul> |
| `ConnectApi.​EthocaAlertRefundStatus`   | Type of Ethoca alert refund status.<ul><li>`NotRefunded`</li><li>`NotSettled`</li><li>`Refunded`</li></ul>                                                                                                                                                                                                                                          |
| `ConnectApi.​EthocaEventType`           | Type of Ethoca event.<ul><li>`AlertOutcomeUpdated`</li><li>`BatchProcessed`</li></ul>                                                                                                                                                                                                                                                               |
| `ConnectApi.​RecordAlertSourceTypeEnum` | Type of source system.<ul><li>`Apex`</li><li>`Internal`</li></ul>                                                                                                                                                                                                                                                                                   |
| `ConnectApi.​RecordAlertSeverityType`   | Type of severity.<ul><li>`Error`</li><li>`Info`</li><li>`Warning`</li></ul>                                                                                                                                                                                                                                                                         |
