---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: afcf615d63e0934a578c1507ac1ba104214364136aaf4e9bdebd05fa179265d0
title: ExpressionSetDefinitionContextDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/expression-set/sforce-api-objects-expressionsetdefinitioncontextdefinition.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-expressionsetdefinitioncontextdefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e809ab3bd6499d6fbb40536d6da51e7817de7017c04bf31a693c880a94b8283f
products:
  - Industry Solutions
---

# ExpressionSetDefinitionContextDefinition

Represents a relationship between an expression set definition and a context definition. This object is available in API version 58.0 and later.

**note:** You can’t add records to this object.

## Fields

### ContextDefinitionApiName

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: API name of the context definition.

### ContextDefinitionId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: ID of the context definition.

  This field is a relationship field.

- **Relationship Name**: ContextDefinition
- **Relationship Type**: Lookup
- **Refers To**: ContextDefinition

### ExecutableContextDefinition

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort
- **Description**: Developer name of the file-based context definition.

### ExpressionSetApiName

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: API name of the expression set.

### ExpressionSetDefinitionId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: ID of the expression set definition.

  This field is a relationship field.

- **Relationship Name**: ExpressionSetDefinition
- **Relationship Type**: Lookup
- **Refers To**: ExpressionSetDefinition
