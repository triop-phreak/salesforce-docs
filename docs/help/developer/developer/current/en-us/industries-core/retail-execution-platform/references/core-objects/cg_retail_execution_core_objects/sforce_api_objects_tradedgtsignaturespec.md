---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7c69633b8b2c560b83e671a8b7470efd6d6eb7115b9d180882d8e3d639c54208
title: TradeDgtSignatureSpec
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_tradedgtsignaturespec.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_tradedgtsignaturespec.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7269095ded4f42a4b43b1b5c61a69506725016f65e94b8d29daf019bd241b48f
products:
  - Consumer Goods
---
# TradeDgtSignatureSpec

Each row defines the specific signing authority within a digital signature specification. It specifies the required role, authentication needs, signing order, and whether the signature is mandatory.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### Description

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The description of the signature specification.

### DisplayOrder

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The display order of the digital signature.

### IsSignatureRequired

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates if the user is required to sign the order or document.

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

### SignatoryRole

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Specifies the user role for the signature specification.

### SignerNameRequirementType

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update

**Description:** Specifies the authentication type needed for the signature specification.

Possible values are:

-   `None`
-   `Optional`
-   `Required`

### TradeDgtSgnSpecSetId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** The signature specification group associated with the specification.

This is a relationship field.

**Relationship Name:** TradeDgtSgnSpecSet

**Relationship Type:** Master-Detail

**Refers To:** TradeDgtSgnSpecSet

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[TradeDgtSignatureSpecHistory](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_history.htm)**

    History is available for tracked fields of the object.
