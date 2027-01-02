---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 59b8f415a11764d4ff91c1fcf7db1ec591e33040787858526febad7d690f09b7
title: ConnectApi.ActionLinkTemplateBindingInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-action-link-template-binding.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-action-link-template-binding.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bed68aa19fac561dc05e55775b655baec7e746cc57d8ad96ad196dc4119863be
products:
  - Salesforce Platform
---

# ConnectApi.ActionLinkTemplateBindingInput

A key-value pair to fill in a binding variable value from an action link template.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`key`|String|The name of the binding variable key specified in the action link template in Setup. For example, if the binding variable in the template is `{!Binding.firstName}`, the key is `firstName`|Required|33.0|
|`value`|String|The value of the binding variable key. For example, if the key is `firstName`, this value could be `Joan`.|Required|33.0|

**See Also**  


-   [ConnectApi.ActionLinkGroupDefinitionInput](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/input-classes/apex-connectapi-input-action-link-group-definition.md)

