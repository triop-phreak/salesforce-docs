---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8e49e96b78d8dd182b0a1d8a82fa7a1786d8836ced7f5e50573e78ce1190f5e3
title: QuickActionListItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-quickactionlistitem.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-quickactionlistitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a39adfaf2c0ef446c147ae8d507857d196818a8d1a64379f12279f51427dc27a
products:
  - Salesforce Platform
---

# QuickActionListItem

Represents an item in a quick action list.

## Version

Introduced in API version 32.0.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE`, `GET`, `HEAD`, `PATCH`, `POST`, `Query`

## Fields

### QuickActionDefinition

- **Type:** picklist
- **Required:** No
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The enum name or ID of the QuickActionDefinition that’s associated with this list item.

### QuickActionListId

- **Type:** reference
- **Required:** No
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the QuickActionList associated with this list item.
- **Relationship name:** QuickActionList
- **Relationship type:** masterdetail
- **Refers to:** [QuickActionList](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-quickactionlist.html)

### SortOrder

- **Type:** int
- **Required:** No
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The order in which this list item appears in the picklist. This field must be an ordinal number greater than 0, and must be unique in the list.

## Usage

A QuickActionListItem associates a QuickActionDefinition with a QuickActionList. You can query to find out which quick actions are in a list, insert or delete to add or remove quick actions from a list, and update to change the order of quick actions in the list.

The following example reverses the order in the list of the actions, and then removes the first action from the list.

```
String query = "SELECT Id,SortOrder FROM QuickActionListItem Where QuickActionListId='" + listId + "'"
SObject[] records = sforce.query(query).getRecords();

for(int i=0;i<records.length;i++) {
   QuickActionListItem item = (QuickActionListItem)records[i];
   item.setSortOrder(records.length-i);
}

sforce.update(records);

// Last record in array is first record in reordered list
sforce.delete(records[records.length-1].getId()); 
```

