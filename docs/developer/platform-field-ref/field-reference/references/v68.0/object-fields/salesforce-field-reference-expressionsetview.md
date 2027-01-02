---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ef6354249bed9bffc70ff9b21ef83b71cf51de0bdcc5e2d0ce95cfd4411c4a45
title: ExpressionSetView
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-expressionsetview.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-expressionsetview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 28a7c05fb16601c19dc421c2c1b7ae6f0b0b91ce1d7ad02bd92592aa8bac3822
products:
  - Salesforce Platform
---

# ExpressionSetView

Represents a virtual object that provides a consolidated view of file-based expression set. File-based expression sets are read-only templates. To be able to modify file-based expression sets, you must clone them first. This object is available in API version 55.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see ExpressionSetView in the *Expression Set Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Description`|Description|string| |255| | |
|`DurableId`|Durable ID|string| |255| | |
|`ExpressionSetDetails`|Expression Set Details|textarea| |32000| | |
|`HasContextDefinitionRef`|Context Definition Reference|boolean| | | | |
|`Id`|Expression Set Template ID|id| |18| | |
|`IsExecutable`|Executable|boolean| | | | |
|`IsTemplate`|Is Template|boolean| | | | |
|`LastModifiedBy`|Last Modified By|string| |255| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`NamespacePrefix`|Namespace Prefix|string| |255| | |
|`Type`|Type|picklist| |255| | |
|`UsageType`|Usage Type|picklist| |255| | |
|`UsageTypeLabel`|Usage Type|string| |255| | |

