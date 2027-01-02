---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f6a4e3b7b6fc863f8e87c25428db6931cfdda25136a5e9568dad6da05bf44151
title: ConnectApi.ActivationContactPointSourceConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-activation-contact-point-source-config.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-activation-contact-point-source-config.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 62f1c69a8d1eebd1573623aeb0590471f9594e91d0bcabc27d4819757c6923c7
products:
  - Salesforce Platform
---

# ConnectApi.ActivationContactPointSourceConfig

Represents an activation contact point source configuration output.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`dataSourceId`|String|ID of the data source.|60.0|
|`dataSourceName`|String|Name of the data source.|60.0|
|`dataSourcePreference`|[`ContactPointPrefEnum`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicontactpointpref)|Type of contact point.<ul><li>`ContactPointPrefAny`</li><li>`ContactPointPrefBusiness`</li><li>`ContactPointPrefPersonal`</li><li>`ContactPointPrefPrimary`</li></ul>|60.0|
|`dataSourcePriority`|Integer|Priority of the data source.|60.0|

