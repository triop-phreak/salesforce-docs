---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 21bf74b1fa0086327840237185474eea39b1c856b83b0691d5df9af9d601cc40
title: CustomHelpMenuItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-customhelpmenuitem.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-customhelpmenuitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7c3675b800f64d3cb2eb1336de67581b6df3f229f82cd8c4a2f8308359c08ff4
products:
  - Salesforce Platform
---

# CustomHelpMenuItem

Represents the items within a section of the Lightning Experience help menu that the admin added to display custom, org-specific help resources.

## Version

Introduced in API version 45.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Packaging Considerations

Although you can package custom Help Menu section information, the section won't appear in the Help Menu Setup page or the Help Menu user interface of orgs where the package is installed. Instead, customers must view the data in the CustomHelpMenuItem and CustomHelpMenuSection objects and then manually add resources on the Help Menu Setup page.

## Fields

### LinkUrl

- **Type:** url
- **Properties:** Create, Filter, Sort, Update
- **Introduced:** API version 45.0
- **Description:** Required. The URL for the resource. Specify up to 1,000 characters.

### MasterLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Required. The name of the resource. Specify up to 100 characters.

### ParentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the custom help section the item belongs to.

This is a relationship field.
- **Relationship name:** Parent
- **Relationship type:** masterdetail
- **Refers to:** [CustomHelpMenuSection](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-customhelpmenusection.html)

### SortOrder

- **Type:** int
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Required. The order of the item within the custom section. Valid values are 1 through 15.

