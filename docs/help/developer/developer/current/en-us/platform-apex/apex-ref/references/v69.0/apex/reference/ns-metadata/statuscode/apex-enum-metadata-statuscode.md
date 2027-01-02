---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fc6a168a972134b0707cd7698d9c80ebf48abde4d3c023ee8e0cd5639da49439
title: StatusCode Enum
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-metadata/statuscode/apex-enum-metadata-statuscode.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-enum-metadata-statuscode.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5c4a800a3d1927b33837daf2f2c140011daae9969ac1d027ddf1fe5c2288f180
products:
  - Salesforce Platform
---

# StatusCode Enum

Describes the status code for an unsuccessful component deploy.

## Enum Values

The following are the values of the `Metadata.StatusCode` enum.

|Value|Description|
|-----|-----------|
|`INVALID_SCS_INBOUND_USER`|Log in as the RunAs user configured in your SCS setup.|
|`REQUIRE_CONNECTED_APP_SCS`|SCS Connected App is not installed.|
|`REQUIRE_CONNECTED_APP_SESSION_SCS`|To use the SCS connected app, the user must be authenticated.|
|`REQUIRE_RUNAS_USER`|A RunAs user must be configured in your org.|

**See Also**  


-   [DeployProblemType Enum](https://developer.salesforce.com/docs/platform/apex-ref/ns-metadata/deployproblemtype/apex-enum-metadata-deployproblemtype.md)

