---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b0dd71420a6a3d5a1fa6843367e0b6f50a78e034733e5a1976e688c3edf184db
title: AccountAccountRelation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_accountaccountrelation.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_accountaccountrelation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5b9faf388ae3e8bac39b0c9fc47383a441641089b6c8313e4c71b0f55efce194
products:
  - Consumer Goods
---
# AccountAccountRelation

Represents a relationship between accounts, such as a relationship between a dealer account and a household account.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountId

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** ID of the account associated with this account account relationship. This field is a relationship field.

**Relationship Name:** Account

**Relationship Type:** Lookup

**Refers To:** Account

### DeclarationType

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Specifies the formal manner or approach used to officially state the stakeholder's role or position.

### EndDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The date when the relationship ends.

### HierarchyType

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Specifies the hierarchy between accounts that are related. Possible values are: Child Parent Peer. The default value is Peer .

Possible values are:

-   `Child`
-   `Parent`
-   `Peer`

### InternalOrgUnitIdentifier

**Type:** string

**Properties:** Filter, Group, Nillable, Sort

**Description:** IOU Id suffix for AAR uniqueness formula. System-populated as '|' + caseSensitiveIouId (or empty string when IOU is null); never user create/editable. Access mirrors the UniqueConstraintFormula/UniqueConstraintActiveFormula fields it feeds.

### InternalOrganizationUnitId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The related internation organization unit of the accounts.

This is a relationship field.

**Relationship Name:** InternalOrganizationUnit

**Relationship Type:** Lookup

**Refers To:** InternalOrganizationUnit

### IsActive

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the account is actively involved with the related account (true) or not (false). The default value is false .

### IsPrimaryRelationship

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the relationship between accounts is a primary relationship.

### IsShareholder

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the stakeholder is a shareholder (true) or not (false).

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The timestamp when the current user last accessed this record, a record related to this record, or a list view.

### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The timestamp when the current user last viewed this record or list view.

### Name

**Type:** string

**Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort

**Description:** Name of the account account relationship.

### OwnerId

**Type:** reference

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** ID of the owner of this object. This field is a polymorphic relationship field.

**Relationship Name:** Owner

**Relationship Type:** Lookup

**Refers To:** Group, User

### PartyRoleRelationId

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The relationship between two accounts. This field is a relationship field.

**Relationship Name:** PartyRoleRelation

**Relationship Type:** Lookup

**Refers To:** PartyRoleRelation

### RelatedAccountId

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The related account in the relationship. This field is a relationship field.

**Relationship Name:** RelatedAccount

**Relationship Type:** Lookup

**Refers To:** Account

### RelatedInverseRecordId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The record that specifies the inverse relationship between the accounts. This field is a relationship field.

**Relationship Name:** RelatedInverseRecord

**Relationship Type:** Lookup

**Refers To:** AccountAccountRelation

### ShareholderHierarchyLevel

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The number of levels between the account and the intermediate shareholder. The shareholder hierarchy level is applicable only to an intermediate share holder.

### ShareholderHierarchyRole

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Specifies the shareholder's ownership type.

### ShareholderType

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Specifies the type of the shareholder.

### StartDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The date when the relationship starts.

### TotalSharePercent

**Type:** percent

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The total percentage of shares owned by the stakeholder, combining both direct and indirect ownership.

### UUID

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Unique Id to manage Uniqueness across active AAR

### UniqueConstraintActiveFormula

**Type:** string

**Properties:** Filter, Group, Nillable, Sort

### UniqueConstraintFormula

**Type:** string

**Properties:** Filter, Group, Nillable, Sort

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[AccountAccountRelationHistory](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_history.htm)**

    History is available for tracked fields of the object.

-   **[AccountAccountRelationOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_ownersharingrule.htm)**

    Sharing rules are available for the object.

-   **[AccountAccountRelationShare](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_share.htm)**

    Sharing is available for the object.
