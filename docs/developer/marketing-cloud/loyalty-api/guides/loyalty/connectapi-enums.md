---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d437bc1fdb94efb4dcfc81e417293f884fc143617a20e7e186a089284da2cda8
title: ConnectApi Enums
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/connectapi-enums.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connectapi-enums.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ef899cc8a20adfa387de646b26e30641db4644a60669b57226742fcdc0ed6324
products:
  - Loyalty Management
---

# ConnectApi Enums

Enums specific to the `ConnectApi` namespace.

`ConnectApi` enums inherit all properties and methods of Apex enums.

Enums are not versioned. Enum values are returned in all API versions. Clients should handle values they don't understand gracefully.

|Enum|Description|
|----|-----------|
|`ConnectApi.​EnrollmentChannelResource`|Type of loyalty member enrollment channel.|
|`ConnectApi.​JournalStatusResource`|Type of journal transaction status.|
|`ConnectApi.​StatementFrequencyResource`|Type of statement generation frequency.|
|`ConnectApi.​StatementMethodResource`|Type of statement delivery method.|

ConnectApi.​EnrollmentChannelResource values:

-   `CallCenter`
-   `Email`
-   `Franchise`
-   `Mobile`
-   `Partner`
-   `Pos`
-   `Print`
-   `Social`
-   `Store`
-   `Web`

ConnectApi.​JournalStatusResource values:

-   `Cancelled`
-   `Error`
-   `Pending`
-   `Processed`

ConnectApi.​StatementFrequencyResource values:

-   `Monthly`
-   `Quaterly`

ConnectApi.​StatementMethodResource values:

-   `Email`
-   `Mail`

