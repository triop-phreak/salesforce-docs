---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 60e53b695092c3e7232ee0034b4a6cad4e881aa188d2405d61a89eeb412082a7
title: Vote
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-vote.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-vote.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c1eb0dd5ea5b945031d4c8957467f0ad37d281ee7b6c7faf449c5853cb49828b
products:
  - Salesforce Platform
---
# Vote

Represents a vote that a user has made on a Knowledge Article, Idea, or Reply.

**note:** If you are importing Vote data into Salesforce and need to set the value for an audit field, such as `CreatedDate`, contact Salesforce. Audit fields are automatically updated during API operations unless you request to set these fields yourself..

## Version

Introduced in API version 12.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- As of Summer ’20 and later, only authenticated internal and external users can access this object.
- Voting on Knowledge articles is available only when Knowledge is enabled.

## Fields

### ParentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the Knowledge Article, Idea, or Reply associated with this vote.

This is a polymorphic relationship field.
- **Relationship name:** Parent
- **Relationship type:** polymorphic
- **Refers to:** [Idea](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-idea.html), [IdeaComment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-ideacomment.html), [KnowledgeArticle](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-knowledgearticle.html), [Question](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-question.html), [Reply](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-reply.html), [Solution](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-solution.html)

### Type

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Picklist that indicates the type of vote. The value `Up` indicates that the vote is a user's positive endorsement of the associated idea or reply. The value `Down` indicates that the vote is a user's negative endorsement of the associated idea or reply.

## Usage

For Knowledge Articles, one vote record is inserted per user per Knowledge Article. Voting for another article version overrides the vote for the previous version.

In version 12.0 and later, use this object to track the votes that users made on ideas. For more information on ideas, see “Understand and Work with Ideas” in the Salesforce Help .

In version 17.0 and later, you must filter using the following syntax when querying this object in a SOQL query: `ParentId = single ID`, `Parent.Type = single Type`, `Id = single ID`, or `Id IN (list of IDs`). See Comparison Operators in the [Salesforce SOQL and SOSL Reference Guide](https://developer.salesforce.com/docs/atlas.en-us.soql_sosl.meta/soql_sosl/) for a sample query.

A SOQL query must filter using one of the following Parent or Id clauses.

- `ParentId = [single ID]`
- `Parent.Type = [single type]`
- `Id = [single ID]`
- `Id IN = [list of IDs]`

