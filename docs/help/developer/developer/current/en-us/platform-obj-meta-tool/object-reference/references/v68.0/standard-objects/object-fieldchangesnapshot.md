---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9a9d3a40c44ad6e99761089c85bf804600707e2eb080975f63768f53ac51bc89
title: FieldChangeSnapshot
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-fieldchangesnapshot.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-fieldchangesnapshot.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5d69985f1c4a480fee3c06403866a48c712cc028333ef289428e63207626116a
products:
  - Salesforce Platform
---
# FieldChangeSnapshot

Use this virtual object to learn which opportunities' close dates changed during the specified time period.

## Version

Introduced in API version 52.0.

## Supported Calls

`describeSObjects()`, `query()`

## Special Access Rules
- To use FieldChangeSnapshot, set up historical trend reporting for opportunities in your org. You must also have the Pipeline Inspection user permission and the Pipeline Inspection setting enabled.

## Fields

### CurrentValueDateOnly

- **Type:** date
- **Properties:** Filter, Group, Nillable
- **Description:** The current value of a date field on the opportunity.

### FieldName

- **Type:** string
- **Properties:** Filter, Group
- **Description:** The name of the field to get the change history for. Possible values are:

- `CloseDate`

### ParentId

- **Type:** reference
- **Properties:** Filter, Group
- **Description:** The ID of the opportunity to get the change history for.

This is a relationship field.
- **Relationship name:** Parent
- **Relationship type:** relationship
- **Refers to:** [Opportunity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunity.html)

### ValidFrom

- **Type:** datetime
- **Properties:** Filter
- **Description:** The date and time that specifies the beginning of the time period.

### ValidTo

- **Type:** datetime
- **Properties:** Filter
- **Description:** The date and time that specifies the end of the time period.

## Usage

Use FieldChangeSnapshot to learn about the first change made to the specified opportunity during the specified time period. Subsequent changes are not returned.

Suppose that last week you changed an opportunity's close date to June 1, 2021. Assuming the opportunity had the ID '006R0000XXXXXXXXXX', the following query would return the

`CurrentValueDateOnly` of June 1, 2021:

```
Select CurrentValueDateOnly from FieldChangeSnapshot where ParentID = '006R0000XXXXXXXXXX' and FieldName = 'CloseDate' and ValidTo = LAST_WEEK AND ValidFrom = LAST_WEEK and CurrentValueDateOnly < 2021-07-01
```

