---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b20e07e122442f2aef82fea64760afacb2acc9a593955d2f22745e892469c9e9
title: AsmtTskDefTmpl
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_asmttskdeftmpl.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_asmttskdeftmpl.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2681052320384900243b9159aac614207b279715b79f936625556334431e446d
products:
  - Consumer Goods
---
# AsmtTskDefTmpl

Each row is a template for creating assessments or surveys. It includes the status, business unit, and user and customer policies. This template makes task definition and survey creation easier. It provides a standard framework and ensures compliance.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ActivityDurationType

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The unit of measurement for the activity duration, such as Minute or Hour.

Possible values are:

-   `Hour`
-   `Minute`

### BusinessFunction

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Defines the functional roles assigned to users when creating new task definitions from this template.

### DefaultActivityDrtn

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The default duration when creating an activity for this assessment task definition template.

### Description

**Type:** textarea

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The description of the assessment task definition template

### DisplayIn

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Specifies the destination to display Assessment Task Definition Template details.

Possible values are:

-   `LandingPage`

### DisplayOrder

**Type:** int

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The unique numeric value that defines the display order of an assessment task definition

### InternalOrganizationUnitId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The Internal Organization Unit of the assessment task definition template.

This is a relationship field.

**Relationship Name:** InternalOrganizationUnit

**Relationship Type:** Lookup

**Refers To:** InternalOrganizationUnit

### IsActive

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the assessment task definition template is active

### IsBrcdScanRequired

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether barcode scanning for asset registration and management is required (true) or not (false)

### IsConcealedMode

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether assets without a current sighting are hidden from field representatives during visits (true) or not (false)

### IsStandardTask

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether this is a routine task definition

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

**Description:** The name of the assessment task definition template.

### OwnerId

**Type:** reference

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** ID of the record owner.

This is a polymorphic relationship field.

**Relationship Name:** Owner

**Relationship Type:** Lookup

**Refers To:** Group, User

### ReferencedApprovalStatus

**Type:** multipicklist

**Properties:** Create, Filter, Nillable, Update

**Description:** Assessment task status values that represent an approval required phase and when a task created from this template enters one of these statuses the system treats it as awaiting supervisor action.

### ShouldIncludeAssortments

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether to include the listed products when creating surveys

### ShouldIncludeHistPrdct

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether to include historical products for creating surveys

### ShouldIncludePlnPrdct

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the assessment has planned products

### ShouldIncludeSpecAcct

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the standard task definition is created with specific accounts or account sets

### UsageType

**Type:** picklist

**Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

**Description:** Specifies the business process of the record

Possible values are:

-   `Retail`

### UserSelectionType

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Specifies which user to select based on the user's association with the customer.

Possible values are:

-   `AllUsers`
-   `PrimaryManager`
-   `PrimaryManagerWithFallback`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[AsmtTskDefTmplHistory](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_history.htm)**

    History is available for tracked fields of the object.

-   **[AsmtTskDefTmplOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_ownersharingrule.htm)**

    Sharing rules are available for the object.

-   **[AsmtTskDefTmplShare](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_share.htm)**

    Sharing is available for the object.
