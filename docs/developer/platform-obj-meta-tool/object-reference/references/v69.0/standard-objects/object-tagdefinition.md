---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 22d2758ac4ade8d55277733e0195025d9cea069986cb9e27b3eba985ff1021c3
title: TagDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-tagdefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-tagdefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b345b761f4101b680ae009243b1f725038bd93f0f46dabf85b4ebf586af2e89b
products:
  - Salesforce Platform
---
# TagDefinition

Defines the attributes of child Tag objects.

## Version

Introduced in API version 14.0.

## Supported Calls

`delete()`, `describeSObjects()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`

## Special Access Rules
- As of Summer ’20 and later, only authenticated internal and external users can access this object.

## Fields

### Name

- **Type:** string
- **Properties:** Filter, Nillable, Sort, Update
- **Description:** The name of the Tag Definition.

### Type

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 14.0

## Usage

When you create a tag for a record, an association is created with to a corresponding TagDefinition:

- If the value in the tag's `Name` field is new, a new TagDefinition record is automatically created and becomes the parent of the tag.
- If the value in the tag's `Name` field already exists in a TagDefinition, that TagDefinition automatically becomes the parent of the tag.

Each TagDefinition record has a one-to-many relationship with its child tag records.

The following standard objects represent tags for records:

- AccountTag
- AssetTag
- CampaignTag
- CaseTag
- ContactTag
- ContractTag
- DocumentTag
- EventTag
- LeadTag
- NoteTag
- OpportunityTag
- SolutionTag
- TaskTag

Custom objects may also be tagged. Tags for custom objects are identified by a suffix of two underscores immediately followed by the word `tag`. For example, a custom object named `Meeting` has a corresponding tag named Meeting__tag in that organization’s WSDL. Meeting__tag is only valid for `Meeting` objects.

TagDefinition is useful for mass operations on any tag record. For instance, if you want to rename existing tags, you can search for the appropriate TagDefinition object, update it, and the child tag's `Name` values are also changed. The following Java example replaces all `WC` tags with the phrase `West Coast`:

```
public void tagDefinitionSample() {
  String soqlQuery = "SELECT Id, Name FROM TagDefinition " +
      "WHERE Name = 'WC'";
  QueryResult qResult = null;
  try {
      qResult = connection.query(soqlQuery);
    TagDefinition tagDef = (TagDefinition) qResult.getRecords()[0];
    tagDef.setName("West Coast");
    connection.update(new SObject[]{tagDef});
  } catch (ConnectionException ce) {
    ce.printStackTrace();
  }
}
```

When a tag is deleted, its parent TagDefinition will also be deleted if the name is not being used; otherwise, the parent remains. Deleting a TagDefinition sends it to the Recycle Bin, along with any associated tag entries.

