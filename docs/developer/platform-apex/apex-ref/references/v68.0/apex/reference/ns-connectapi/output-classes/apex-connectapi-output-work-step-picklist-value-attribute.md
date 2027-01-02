---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aceb4eab0b99f84bed0775050d7289798190c39d72b3a631bd089b4d9ff69153
title: ConnectApi.WorkStepPicklistValueAttribute
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-work-step-picklist-value-attribute.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-work-step-picklist-value-attribute.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a0ee1e8fbee3681adfb72768fee0b94685eec46276bf5590a291476aef3d631e
products:
  - Salesforce Platform
---

# ConnectApi.WorkStepPicklistValueAttribute

Work step picklist value attributes.

Subclass of [ConnectApi.AbstractPicklistValueAttributes](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-abstract-picklist-value-attributes.md)

To use work step status picklist value attributes, you must have [Field Service](https://developer.salesforce.com/docs/atlas.en-us.field_service_dev.meta/field_service_dev/fsl_dev_set_up.htm) enabled in your org.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`sortOrder`|Integer|Order in which the work step statuses are displayed in the status category’s picklist.|66.0|
|`statusCode`|String|Status category of the work step.|66.0|

For more information, see the [WorkStepStatus object documentation](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_workstepstatus.htm).

