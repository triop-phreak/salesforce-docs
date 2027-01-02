---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e68c791394498fa6ca671326dbeec0492bfbda4a5c767d701c205df9283ee899
title: ProdtDecompEnrchVarMap
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/dynamic-revenue-orchestrator/standard-objects/sforce-api-objects-prodtdecompenrchvarmap.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-prodtdecompenrchvarmap.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: adda7f3805b127ba2cbc47317b22d9ddf928e7e6b377c041648ac104667866c7
products:
  - Revenue Cloud
---

# ProdtDecompEnrchVarMap

Represents the mapping of a field context tag or an attribute to a variable within an expression set. This object is available in API version 64.0 and later.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`,

## Fields

### AttributeDefinitionId

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The attribute definition the expression set variable is mapped to when creating the enrichment rule.

This field is a relationship field.

-   **Relationship Name**: AttributeDefinition
-   **Refers To**: AttributeDefinition

### ExpressionSetVarName

-   **Type**: string
-   **Properties**: Filter, Group, Sort
-   **Description**: The name of the variable that's mapped to the expression set defined in the enrichment rule.

### FieldContextTagName

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The name of the field context tag to which the expression set variable is mapped when creating the enrichment rule.

### ProductAttributeIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: The product attribute from an internal or external catalog, used by DRO to copy data during the enrichment process. This field is available in API version 65.0 and later.

### ProductDecompEnrichmentRuleId

-   **Type**: reference
-   **Properties**: Filter, Group, Sort
-   **Description**: The rule that contains the mappings between the fields and attributes for the decomposing product.

This field is a relationship field.

-   **Relationship Name**: ProductDecompEnrichmentRule
-   **Relationship Type**: Master-detail
-   **Refers To**: ProductDecompEnrichmentRule (the master object)

### VariableType

-   **Type**: picklist
-   **Properties**: Defaulted on create, Filter, Group, Restricted picklist, Sort
-   **Description**: Specifies whether the expression set variable is an input or output variable.

Valid values are `Input` or `Output`.

The default value is `Input`.

