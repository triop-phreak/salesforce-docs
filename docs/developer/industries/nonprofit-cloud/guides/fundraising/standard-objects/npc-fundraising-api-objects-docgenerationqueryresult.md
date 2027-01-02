---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8e84720fdaef3a3589ded2f75c1f30a54f46dc11ec5c9c07481085a0982a8e1f
title: DocGenerationQueryResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/fundraising/standard-objects/npc-fundraising-api-objects-docgenerationqueryresult.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/npc-fundraising-api-objects-docgenerationqueryresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2276c3ed2b6fb14a741a3b650cda313863590690f046ea4efe92c5eab933d70c
products:
  - Nonprofit
---

# DocGenerationQueryResult

Represents information, including a report, template, and process lookup, for a document generation job. This object is available in API version 61.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available only if the FundraisingAccess license is enabled and the DocGen User permission set and the Fundraising User system permission are assigned to users.

## Fields

### DocumentGenerationProcessId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The process associated with the document creation.

  This field is a relationship field.

- **Relationship Name**: DocumentGenerationProcess
- **Relationship Type**: Lookup
- **Refers To**: DocumentGenerationProcess

### DocumentTemplateId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The template associated with the document creation.

  This field is a relationship field.

- **Relationship Name**: DocumentTemplate
- **Relationship Type**: Lookup
- **Refers To**: DocumentTemplate

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name of the batch query job.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: ID of the owner of this object.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Relationship Type**: Lookup
- **Refers To**: Group, User

### ReportFolderId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The report folder associated with the document generation query result.

  This is a relationship field and is available from API version 62.0 and later.

- **Relationship Name**: ReportFolder
- **Refers To**: Folder

### RunDateTime

- **Type**: dateTime
- **Properties**: Create, Defaulted on create, Filter, Sort, Update
- **Description**: The date and time when the query and job was run.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [DocGenerationQueryResultChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_change_event.htm)

  - : Change events are available for the object.

- [DocGenerationQueryResultFeed](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [DocGenerationQueryResultHistory](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_history.htm)

  - : History is available for tracked fields of the object.

- [DocGenerationQueryResultOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_ownersharingrule.htm)

  - : Sharing rules are available for the object.

- [DocGenerationQueryResultShare](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_share.htm)

  - : Sharing is available for the object.
