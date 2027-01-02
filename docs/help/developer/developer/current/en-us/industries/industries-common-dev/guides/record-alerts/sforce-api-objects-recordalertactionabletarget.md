---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d9150eef5b9770691d97dbaa70ebddf24862bef8f25358ddd61ecafdfe2debd1
title: RecordAlertActionableTarget
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/record-alerts/sforce-api-objects-recordalertactionabletarget.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-recordalertactionabletarget.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ddf20974e601c5e619bfc86f6fd6194c572c38e731bc3beeb2a6cbfe71e8ef95
products:
  - Industry Solutions
---



# RecordAlertActionableTarget

Represents the action associated with the parent record alert. This object is available in API version 63.0 and later.



**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferenceDate` isn't null, the user accessed this record or list view indirectly.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name of the record alert actionable target.

### RecordAlertId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The parent record alert associated with the record alert actionable target.

  This field is a relationship field.

- **Relationship Name**: RecordAlert
- **Relationship Type**: Master-detail
- **Refers To**: RecordAlert (the master object)

### TargetObjectName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The name of the target object that's used to create a record on the parent record alert. Applicable when users specify create in the type field.

### TargetRecordIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The ID of the target record that a user is navigated to. Applicable when users specify view in the type field.

### Type

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Specifies the type of the record alert actionable target, such as create or view.
- **Possible values**:

  - `Create`
  - `View`
