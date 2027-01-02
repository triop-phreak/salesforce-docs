---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8228f684520bf45fff05bebd7b92ab1c62465b3cb31f4f1e5b07f57626c63874
title: ExpressionSetDefinitionContextDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-expressionsetdefinitioncontextdefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-expressionsetdefinitioncontextdefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fe013c438852af825ceb010e01e32867f823adb1ad345d606eeafe24603f4bb8
products:
  - Salesforce Platform
---

# ExpressionSetDefinitionContextDefinition

Represents a relationship between an expression set definition and a context definition. This object is available in API version 58.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see ExpressionSetDefinitionContextDefinition in the *Expression Set Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ContextDefinitionApiName`|Context Definition API Name|string| |255| | |
|`ContextDefinitionId`|ContextDefinition ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`ExecutableContextDefinition`|Executable Context Definition|string| |255| | |
|`ExpressionSetApiName`|Expression Set Definition API Name|string| |255| | |
|`ExpressionSetDefinitionId`|ExpressionSetDefinition ID|reference| |18| | |
|`Id`|ExpressionSetDefinitionContextDefinition ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

