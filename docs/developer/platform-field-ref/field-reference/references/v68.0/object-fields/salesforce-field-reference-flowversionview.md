---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6ab4da28d3064a75fcf836e6fc891f6dee78c8684fc535e1d66beffebc2f0c70
title: FlowVersionView
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-flowversionview.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-flowversionview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ec871f1f7c5d36fa83700ebe2a9c438576be96313e582365aae32d3249d42e42
products:
  - Salesforce Platform
---

# FlowVersionView

Represents the version of a flow definition. This object is available in API version 46.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [FlowVersionView](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_flowversionview.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ApiVersion`|API Version|double| | |18|0|
|`ApiVersionRuntime`|API Version Runtime|double| | |18|0|
|`AreMetricsLoggedToDataCloud`|Log Metrics to Data Cloud|boolean| | | | |
|`CapabilityType`|Capability Type|string| |255| | |
|`CapacityCategory`|Capacity Category|picklist| |255| | |
|`Description`|Version Description|string| |255| | |
|`DurableId`|Durable ID|string| |255| | |
|`FlowDefinitionViewId`|Flow Definition View ID|string| |512| | |
|`Id`|Flow Version View ID|id| |18| | |
|`IsSwingFlow`|Is Swing Flow|boolean| | | | |
|`IsTemplate`|Is Template|boolean| | | | |
|`Label`|Version Label|string| |255| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`ProcessType`|Process Type|picklist| |255| | |
|`RunInMode`|Run in Mode|picklist| |255| | |
|`Status`|Version Status|picklist| |255| | |
|`VersionNumber`|Version Number|int|9| | | |

