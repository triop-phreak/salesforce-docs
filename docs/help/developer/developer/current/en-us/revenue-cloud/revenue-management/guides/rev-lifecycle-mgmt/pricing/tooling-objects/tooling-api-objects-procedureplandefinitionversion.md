---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9a84f9e913e1ce39fa09267eea788fa42c232ada46740edecbfbb586d12d3ab2
title: ProcedurePlanDefinitionVersion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/tooling-objects/tooling-api-objects-procedureplandefinitionversion.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/tooling-api-objects-procedureplandefinitionversion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9dd39532e597edf76342c731da0f9ae365afc99e30c99883c0533e3f34422305
products:
  - Revenue Cloud
---

# ProcedurePlanDefinitionVersion

Represents the versions for a procedure plan definition. Multiple versions under a procedure plan definition must be active at a time, which can be resolved at run time using the rank field. This object is available in API version 62.0 and later.



**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.



## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE, GET, HEAD, PATCH, POST, Query`

## Fields

### ContextDefinition

**Type:** picklist

**Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

**Description:** The context definition associated with the procedure plan definition record.

Valid values are:

-   `11ODU00000007Zx2AI`
-   `11ODU000000084F2AQ`
-   `CollectionPlanEvent__stdctx`
-   `CommerceCartContextDefinition__stdctx`
-   `SalesTransactionContext__stdctx`
-   `TestContextService__stdctx`
-   `TestDynamicAttribute__stdctx`
-   `TestExtendedDefinition__stdctx`

### DefaultReadContextMapping

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The default read context mapping used to read from the mapped object and populate the context definition.

### DefaultSaveContextMapping

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The save context mapping used to save from the context definition and populate the mapped object.

### DeveloperName

**Type:** string

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The unique name of the procedure plan definition version record.

This name must begin with a letter and use only alphanumeric characters and underscores. It can't include spaces, end with an underscore, or have two consecutive underscores.

### EffectiveFrom

**Type:** dateTime

**Properties:** Create, Filter, Sort, Update

**Description:** The date and time when the procedure plan definition comes into effect.

### EffectiveTo

**Type:** dateTime

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The date and time when the procedure plan definition is no longer in effect.

### InheritedFrom

**Type:** string

**Properties:** Create, Filter, Group, idLookup, Nillable, Sort

**Description:** The template from which this procedure plan definition is created.

### IsActive

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates if this procedure plan definition version is active ( `true`) or not ( `false`).

The default value is `false`.

### ProcedurePlanDefinitionId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** The procedure plan definition associated with this procedure plan definition version record.

This field is a relationship field.

**Relationship Name:** ProcedurePlanDefinition

**Relationship Type:** Master-detail

**Refers To:** ProcedurePlanDefinition (the master object)

### Rank

**Type:** int

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The current rank of the procedure plan definition version that’s used to determine which procedure plan definition version is executed .

