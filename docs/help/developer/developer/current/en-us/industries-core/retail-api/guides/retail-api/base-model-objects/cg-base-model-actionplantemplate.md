---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cba3fbfdd4b651b92789414d472deb18059233860ec29a82093bc6e9c3e50fd1
title: ActionPlanTemplate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/base-model-objects/cg-base-model-actionplantemplate.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/cg-base-model-actionplantemplate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7ca47179d4074356a9cd885fbba26feb0e6105e48f7a14d1957ca552f933a399
products:
  - Consumer Goods
---

# ActionPlanTemplate

Represents the instance of an action plan template. This object is available in API version 60.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`

## Fields

### ActionPlanType

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort

**Description:** The action plan template's type. Always set to Industries.

Possible values are:

-   `Industries`
-   `Retail`

### Category

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Specifies the category that the action plan template belongs to. Available in API version 64.0 and later.

### Description

**Type:** textarea

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The description of this action plan template.

### EstimatedCompletionDays

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The estimated number of days to complete the action plan. Available in API version 64.0 and later.

### FileBasedTemplatePath

**Type:** string

**Properties:** Filter, Group, Nillable, Sort

**Description:** The path of the file based template using which the action plan template is created. Available in API version 64.0 and later.

### IsAdHocItemCreationEnabled

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether users can add tasks or other items to generated action plans ( true ) or not ( false ).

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

**Description:** The name of this action plan template.

### OwnerId

**Type:** reference

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** The ID of the user who owns this action plan template.

This is a polymorphic relationship field.

**Relationship Name:** Owner

**Relationship Type:** Lookup

**Refers To:** Group, User

### SourceType

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Specifies the source type to which the action plan template belongs to. Available in API version 64.0 and later.

### Status

**Type:** picklist

**Properties:** Filter, Group, Nillable, Restricted picklist, Sort

**Description:** The status of this action plan template.

Possible values are:

-   `Draft`
-   `Obsolete`
-   `Final`
-   `ReadOnly`

### Subcategory

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The subcategory to which the action plan template belongs. Available in API version 64.0 and later.

### TargetEntityType

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort

**Description:** The parent object this action plan template relates to. Always set to Account.

Possible values are:

-   `Account`
-   `Asset`
-   `Case`
-   `Contact`
-   `Contract`
-   `Lead`
-   `Opportunity`
-   `Visit`
-   `WorkOrder`
-   `WorkOrderLineItem`

### UniqueName

**Type:** string

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The unique name for this action plan template. This field is unique within your organization.
