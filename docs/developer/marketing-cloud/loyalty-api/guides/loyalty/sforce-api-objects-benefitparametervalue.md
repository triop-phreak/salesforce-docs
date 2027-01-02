---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 42b489d04749cdf9288ee2655424c953e3d502f1d6ad4be6406c66c7a370f813
title: BenefitParameterValue
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/sforce-api-objects-benefitparametervalue.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-benefitparametervalue.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b4780e23cdee0ff4355010f4d81b73efebb73361c66931f153f772de25f85848
products:
  - Loyalty Management
---

# BenefitParameterValue

Represents the runtime value of a parameter that's used when executing a flow for benefit action. This object is available in API version 52.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### BenefitActionParameterId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The benefit action parameter value associated with the benefit action.

This is a relationship field.

**Relationship Name:** BenefitActionParameter

**Relationship Type:** Lookup

**Refers To:** BenefitActionParameter

### BenefitId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** The benefit associated with the benefit action.

This is a relationship field.

**Relationship Name:** Benefit

**Relationship Type:** Lookup

**Refers To:** Benefit

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user referenced this record.

### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user viewed this record.

### Name

**Type:** string

**Properties:** Create, Filter, Group, idLookup, Sort, Update

**Description:** The name of the benefit parameter value.

### ParameterValue

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The pre-defined values of the parameter.

