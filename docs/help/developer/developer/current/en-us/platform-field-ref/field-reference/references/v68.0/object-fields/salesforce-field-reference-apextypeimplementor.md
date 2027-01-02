---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d8660e75d5d3d1a2d23c7a612b7318cba462a82f8ec38f072564152e9bc9fa6d
title: ApexTypeImplementor
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-apextypeimplementor.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-apextypeimplementor.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d9a98327c919d88a2b113b0756c6eb6ec4e275a674b93dd49cfcb4ab8360270c
products:
  - Salesforce Platform
---

# ApexTypeImplementor

Represents Apex classes that directly or indirectly implement an interface. Using a SOQL query, this object gets information about public or global classes and only global classes for installed managed packages. This object is available in API version 54.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ApexTypeImplementor](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_apextypeimplementor.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ApexClassId`|Class ID|reference| |18| | |
|`ClassName`|Class Name|string| |81| | |
|`ClassNamespacePrefix`|Class Namespace Prefix|string| |15| | |
|`DurableId`|Durable ID|string| |255| | |
|`Id`|Apex Type Implementor ID|id| |18| | |
|`InterfaceApexClassId`|Class ID|reference| |18| | |
|`InterfaceName`|Interface Name|string| |81| | |
|`InterfaceNamespacePrefix`|Interface Namespace Prefix|string| |15| | |
|`IsConcrete`|Is Concrete|boolean| | | | |

