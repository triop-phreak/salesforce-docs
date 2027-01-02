---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 438ecb9961aee745f035649420d6a88c59c056316e9d0ccd9857bc70004827cd
title: ConnectApi.ContactPointSourceInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-contact-point-source.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-contact-point-source.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 38ab5d5f296efaa1798b9bced33d0a5faac523a5351917c29dbd603cf67c65ff
products:
  - Salesforce Platform
---

# ConnectApi.ContactPointSourceInput

Represents the configuration input for contact point sources.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`dataSourceId`|String|Record ID of the data source.| |60.0|
|`dataSourcePreference`|[`ContactPointPrefEnum`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicontactpointpref)|Type of contact point.<ul><li>`ContactPointPrefAny`</li><li>`ContactPointPrefBusiness`</li><li>`ContactPointPrefPersonal`</li><li>`ContactPointPrefPrimary`</li></ul>| |60.0|
|`dataSourcePriority`|Integer|Priority of the data source.| |60.0|
|`id`|String|ID of the data source.| |60.0|
|`name`|String|Name of the data source.| |60.0|

