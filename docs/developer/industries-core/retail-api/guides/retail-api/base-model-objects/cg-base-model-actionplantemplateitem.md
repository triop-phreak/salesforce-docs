---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e5ca39cf76799cc0c44daed6087ecd15617e140ffe06401d39c509f67d266758
title: ActionPlanTemplateItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/base-model-objects/cg-base-model-actionplantemplateitem.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/cg-base-model-actionplantemplateitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1f136efa2baa4650059daa80a3f5693b60d735f9f0c92371a5142c3b202324af
products:
  - Consumer Goods
---

# ActionPlanTemplateItem

Represents the instance of an item on an action plan template version. This object is available in API version 44.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`

## Fields

### ActionPlanTemplateVersionId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** The version of the action plan template this item is for.

This is a relationship field.

**Relationship Name:** ActionPlanTemplateVersion

**Relationship Type:** Master-Detail

**Refers To:** ActionPlanTemplateVersion

### DisplayOrder

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The order in which this item is displayed within the action plan template version.

### IsActive

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the task created from this template item is active. The default value is false .

### IsRequired

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the task created from this template item is required. The default value is false .

### ItemEntityType

**Type:** picklist

**Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

**Description:** The type of action plan template item entity.

Possible values are:

-   `AssessmentTask`
-   `DeliveryTask`
-   `DocumentChecklistItem`
-   `Event`
-   `OtherComponentTask`
-   `RecordAction`
-   `SignatureTask`
-   `Task`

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

**Description:** The unique identifier for this action plan template item record.

### UniqueName

**Type:** string

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The unique name for this action plan template item. This field is unique within your organization.
