---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a72aae90f31274c2b23fcff59509de2f9c268fed6467c703e1ae9e64125154f3
title: FlowDefinitionView
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-flowdefinitionview.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-flowdefinitionview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 944fce9f52c0cea94afd867fa6ed36bf5f24dbc35fbf52f208cb1aa4073fb3c2
products:
  - Salesforce Platform
---

# FlowDefinitionView

Represents the description of a flow definition. This object is available in API version 46.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [FlowDefinitionView](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_flowdefinitionview.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActiveVersionId`|Active Flow Version API Name or ID|string| |255| | |
|`ApiName`|Flow API Name|string| |255| | |
|`ApiVersion`|API Version|int|9| | | |
|`AreMetricsLoggedToDataCloud`|Log Metrics to Data Cloud|boolean| | | | |
|`Builder`|Built with|string| |255| | |
|`CapacityCategory`|Capacity Category|picklist| |255| | |
|`Description`|Flow Description|string| |255| | |
|`DurableId`|Durable ID|string| |255| | |
|`Environments`|Environments|multipicklist| |4099|0| |
|`HasAsyncAfterCommitPath`|Has Asynchronous After Commit Path|boolean| | | | |
|`Id`|Flow Definition View ID|id| |18| | |
|`InstalledPackageName`|Package Name|string| |240| | |
|`IsActive`|Active|boolean| | | | |
|`IsOutOfDate`|Is Using an Older Version|boolean| | | | |
|`IsOverridable`|Overridable|boolean| | | | |
|`IsSwingFlow`|Is Swing Flow|boolean| | | | |
|`IsTemplate`|Template|boolean| | | | |
|`Label`|Flow Label|string| |255| | |
|`LastModifiedBy`|Last Modified By|string| |255| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LatestVersionId`|Latest Flow Version API Name or ID|string| |255| | |
|`ManageableState`|Package State|picklist| |255| | |
|`NamespacePrefix`|Flow Namespace|string| |255| | |
|`OverriddenById`|Flow Definition View ID|string| |512| | |
|`OverriddenFlowId`|Flow Definition View ID|string| |512| | |
|`ProcessType`|Process Type|picklist| |255| | |
|`RecordTriggerType`|Record Trigger Type|picklist| |255| | |
|`SourceTemplateId`|Flow Definition View ID|string| |512| | |
|`SupportedEnvironments`|Supported Environments|string| |255| | |
|`TriggerObjectOrEventId`|Entity Definition ID|string| |512| | |
|`TriggerObjectOrEventLabel`|Triggering Object or Platform Event Label|string| |255| | |
|`TriggerOrder`|Trigger Order|int|9| | | |
|`TriggerType`|Trigger|picklist| |255| | |
|`VersionNumber`|Version Number|int|9| | | |

