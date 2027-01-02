---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ff6a48b02884ef73ad512a561d8333be9688d2fa777dcedc798d43293a998374
title: TaskWhoRelation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-taskwhorelation.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-taskwhorelation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: df97617989f5ae8dd7bceffb697d1f4510528c97b8dc5136a5ca54d2108ff4d3
products:
  - Salesforce Platform
---
# TaskWhoRelation

Represents the relationship between a task and a lead or contacts.

TaskWhoRelation allows a variable number of relationships: one lead or up to 50 contacts. Available only if you’ve enabled Shared Activities for your organization.

## Version

Introduced in API version 29.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Fields

### AccountId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Indicates the Account ID of the relation.

For information on IDs, see ID Field Type.
- **Relationship name:** Account
- **Relationship type:** relationship
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html)

### RelationId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Indicates the ID of the contacts or lead related to the task.
- **Relationship name:** Relation
- **Relationship type:** polymorphic
- **Refers to:** [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html), [Lead](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lead.html)

### TaskId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Indicates the ID of the task.
- **Relationship name:** Task
- **Relationship type:** relationship
- **Refers to:** [Task](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-task.html)

### Type

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Indicates whether the person related to the task is a lead or contact.

## Usage

Here's a Java example that queries contacts associated with a task.

```
public void queryWhosOfTaskSample() {
    String soqlQuery = "SELECT Id, Subject, (SELECT RelationId, Relation.Name, IsWhat from TaskWhoRelations) FROM Task WHERE Id = '00Tx0000005OKEN'";
    QueryResult qResult = null;
    try {
        qResult = connection.query(soqlQuery);
        TaskWhoRelation relation1 = (TaskWhoRelation)qResult.getRecords()[0].getTaskWhoRelations().getRecords()[0];
    } catch (ConnectionException ce) {
        ce.printStackTrace();
    }
}
```

