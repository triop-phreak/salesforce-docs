---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eb602137b053731c04e05d7980e55dad32960f9ee09154bcda06e5386b45ef10
title: ConnectApi.DigestJob
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-digest-job.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-digest-job.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4c154849831fee23e4820e4eb1504fb5c0bf0e1d3abfdfe64ddd791e730fbd9b
products:
  - Salesforce Platform
---

# ConnectApi.DigestJob

Represents a successfully enqueued API digest job request.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`period`|[`ConnectApi.​DigestPeriod`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapidigestperiod)|Time period that’s included in a Chatter email digest. Values are:<ul><li>`DailyDigest`—The email includes up to the 50 latest posts from the previous day.</li><li>`WeeklyDigest`—The email includes up to the 50 latest posts from the previous week.</li></ul>|37.0|

