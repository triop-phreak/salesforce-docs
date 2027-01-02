---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0c52c41802b0aed33631280d4e3393b8077bcf2c04700433bd7406c026123f37
title: ProcedurePlanSection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/tooling-objects/tooling-api-objects-procedureplansection.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/tooling-api-objects-procedureplansection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: db002d936f9f41f474b0616dd24a9f84f8a2fd040993fa8e103f33bc57c4dc7b
products:
  - Revenue Cloud
---

# ProcedurePlanSection

Represents various procedure setup sections for a procedure plan definition. Each section enables the setup of a procedure of a type that can be further determined by using a rule-based criteria or it can be set based on a selected lookup table. This object is available in API version 62.0 and later.



**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.



## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE, GET, HEAD, PATCH, POST, Query`

## Fields

### Description

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The description of the procedure plan section.

### IsInherited

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort

**Description:** Indicates if the section is inherited from a template ( `true`) ot not ( `false`).

The default value is `false`.

### Phase

**Type:** string

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The phase associated with the procedure plan section record.

### ProcedurePlanVersionId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** The procedure plan version associated with this procedure plan section record.

This field is a relationship field.

**Relationship Name:** ProcedurePlanVersion

**Relationship Type:** Master-detail

**Refers To:** ProcedurePlanDefinitionVersion (the master object)

### ResolutionType

**Type:** picklist

**Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

**Description:** The type of resolution used to filter the procedure.

Valid values are `Default` or `RuleBased`

### SectionType

**Type:** picklist

**Properties:** Create, Filter, Group, Restricted picklist, Sort

**Description:** The type of procedure section.

Valid values are `Custom`, `PricingDiscoveryProcedure`, `PricingProcedure`, or `ProductDiscoveryProcedure`

### Sequence

**Type:** int

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The sequence in which the procedures are processed.

### SubSectionType

**Type:** string

**Properties:** Create, Filter, Group, Sort

**Description:** The procedure subsection added to the procedure plan definition.

