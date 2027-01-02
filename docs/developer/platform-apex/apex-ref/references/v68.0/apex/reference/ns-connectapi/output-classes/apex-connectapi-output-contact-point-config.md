---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0bf5ab797aba9bc9d225d4e317f347483dbc837d1515d8efee9cfddb367ff610
title: ConnectApi.ContactPointConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-contact-point-config.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-contact-point-config.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cba0608adc229785365939ab98d8f8cd36e8aeb22994ccefecf82d6b874e3839
products:
  - Salesforce Platform
---

# ConnectApi.ContactPointConfig

Represents an activation contact point configuration output.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`activationContactPointFieldConfig`|[`ConnectApi.ActivationContactPointsFieldConfig`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-activation-contact-points-field-config.md)|Contact point field configurations.|60.0|
|`activationContactPointSourcesConfig`|[`ConnectApi.ActivationContactPointsSourceConfig`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-activation-contact-points-source-config.md)|Contact point source configurations.|60.0|
|`contactPointFilterExpression`|[`ConnectApi.ContactPointFilterExpression`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-contact-point-filter-expression.md)|Contact point filter expression.|60.0|
|`contactPointPath`|String|Contact point path.|60.0|
|`contactPointType`|[`ContactPointTypeRepresentationEnum`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicontactpointtype)|Type of contact point.<ul><li>`Email`</li><li>`Maid`</li><li>`Ott`</li><li>`Phone`</li><li>`Push`</li><li>`Subscriber_Key_Email`</li><li>`Subscriber_Key_Phone`</li><li>`WhatsApp`</li></ul>|60.0|
|`entityId`|String|ID of the entity.|60.0|
|`entityName`|String|Name of the entity.|60.0|
|`queryPathConfigList`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[`ConnectApi.​QueryPathConfigList`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-query-path-config-list.md)>|List of query path configurations.|60.0|

