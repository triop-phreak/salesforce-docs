---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5d8b9f1889829a440fa18fd632879feca7b5c2edd9ee94f1da3e5be53ddd7d56
title: ProcedurePlanVariable
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/tooling-objects/tooling-api-objects-procedureplanvariable.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/tooling-api-objects-procedureplanvariable.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 755ace8ef4be0e5cd586b4e4dc8fdcad4f34cced217f6b2c7d201c93a8763fa0
products:
  - Revenue Cloud
---

# ProcedurePlanVariable

Represents the setup for any adhoc user-defined variable that can be linked to a procedure plan definition record. This object is available in API version 62.0 and later.



**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.



## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE, GET, HEAD, PATCH, POST, Query`

## Fields

### DataType

**Type:** picklist

**Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

**Description:** The data type of the input procedure plan variable.

### DefaultValue

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The default value for the user-defined procedure plan variable.

### DeveloperName

**Type:** string

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The unique name of the procedure plan variable record.

This name must begin with a letter and use only alphanumeric characters and underscores. It can't include spaces, end with an underscore, or have two consecutive underscores.

### Label

**Type:** string

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The label of the procedure plan variable.

### ProcedurePlanVersionId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** The procedure plan version associated with the procedure plan variable record.

This field is a relationship field.

**Relationship Name:** ProcedurePlanVersion

**Relationship Type:** Master-detail

**Refers To:** ProcedurePlanDefinitionVersion (the master object)

