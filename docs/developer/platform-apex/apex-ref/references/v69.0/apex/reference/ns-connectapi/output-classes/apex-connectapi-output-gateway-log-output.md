---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ba29cf8347ed27c9c707f71fcad10f6d7472cc8affa77798acbdd898f2215145
title: ConnectApi.GatewayLogResponse
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-gateway-log-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-gateway-log-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7b5e96176f71d66a5df2aa454ca0163d5d707780b5bbdbda754a24b36fd56713
products:
  - Salesforce Platform
---

# ConnectApi.GatewayLogResponse

Gateway log output.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`createdDate`|Datetime|Date when the gateway log was created.|50.0|
|`gatewayResultCode`|String|Result codes that show the status of a transaction as it is passed to the financial institution and then returned to the client.|50.0|
|`id`|String|ID of the gateway log record.|50.0|
|`interactionStatus`|String|Gateway interaction status. It can be SUCCESS, FAILED, or TIMEOUT.|50.0|

