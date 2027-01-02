---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 63e6eab36f9534692ab3d4632b9142d2b9eef9cf4d4206ce596205d7e0c8eafb
title: ConnectApi.CustomListAudienceCriteria
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-custom-list-audience-criteria.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-custom-list-audience-criteria.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b35c857b01f84a12e35d0ab5ac74bc92017049333b22545a2fb4bdd2c057a211
products:
  - Salesforce Platform
---

# ConnectApi.CustomListAudienceCriteria

Criteria for the custom list type of custom recommendation audience.

Subclass of [ConnectApi.AudienceCriteria](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-audience-criteria.md).

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`memberCount`|Integer|Total number of members in the custom recommendation audience.|36.0|
|`members`|[`ConnectApi.UserReferencePage`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-user-reference-collection.md)|Members of the custom recommendation audience.|36.0|

