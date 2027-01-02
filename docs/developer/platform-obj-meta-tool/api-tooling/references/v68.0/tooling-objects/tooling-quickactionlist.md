---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 39bcda4bee74ab1b5e062607cdbd9e907c7fe6107ad180754ae1256e28d802f9
title: QuickActionList
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v68.0/tooling-objects/tooling-quickactionlist.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-quickactionlist.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a1b50500573733dce122ad82c49187ce8351fccbeb0e2a91a196028355e9c2e1
products:
  - Salesforce Platform
---
# QuickActionList

Represents a list of quick actions.

## Version

Introduced in API version 32.0.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE`, `GET`, `HEAD`, `PATCH`, `POST`, `Query`

## Fields

### LayoutId

- **Type:** reference
- **Required:** No
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the associated layout.
- **Relationship name:** Layout
- **Relationship type:** polymorphic
- **Refers to:** [Layout](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-layout.html), [FlexiPage](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-flexipage.html), Site

## Usage

A QuickActionList is a junction between QuickActionListItem objects and a layout. If a layout doesn’t have an associated QuickActionList, it inherits the actions from the global page layout.

The following example retrieves all quick action lists in an organization and their associated layout ID.

```
String query = "SELECT Id,LayoutId FROM QuickActionList";
SObject[] records = sforce.query(query).getRecords();

for (int i = 0; i < records.length; i++) {
   QuickActionList list = (QuickActionList)records[i];
   String relatedLayoutId = list.get("LayoutId");
}
```

