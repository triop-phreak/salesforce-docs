---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5e0d1e56837485b3995081b4bafd760cb649c08c571a8798f4b50e7e9df44178
title: AsmtTskDefAcct
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_asmttskdefacct.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_asmttskdefacct.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 16782e3b8f92fd6adc8bdb46cc0b5f21e9b2f1677c2a795c70cc72cae1f3b884
products:
  - Consumer Goods
---
# AsmtTskDefAcct

Each row represents the relationship between an account and an assessment task definition. This defines whether the task applies to the specific customer. Additionally, ensures that only relevant assessment tasks are assigned to specific customers.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountId

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The account for the assessment task definition.

This is a relationship field.

**Relationship Name:** Account

**Relationship Type:** Lookup

**Refers To:** Account

### AssessmentTaskDefinitionId

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The assessment task definition related to the account.

This is a relationship field.

**Relationship Name:** AssessmentTaskDefinition

**Relationship Type:** Lookup

**Refers To:** AssessmentTaskDefinition

### IsExcluded

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the assessment task is applicable for the account.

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

**Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort

### OwnerId

**Type:** reference

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** ID of the record owner.

This is a polymorphic relationship field.

**Relationship Name:** Owner

**Relationship Type:** Lookup

**Refers To:** Group, User

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[AsmtTskDefAcctHistory](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_history.htm)**

    History is available for tracked fields of the object.

-   **[AsmtTskDefAcctOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_ownersharingrule.htm)**

    Sharing rules are available for the object.

-   **[AsmtTskDefAcctShare](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_share.htm)**

    Sharing is available for the object.
