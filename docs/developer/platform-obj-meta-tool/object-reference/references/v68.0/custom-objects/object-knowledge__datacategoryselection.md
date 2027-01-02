---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4d20155138b6265798bf07485605dcd0019bcce3d1976d5ec0b5ea9cc2a8023e
title: Knowledge__DataCategorySelection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/custom-objects/object-knowledge__datacategoryselection.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/custom-objects/object-knowledge__datacategoryselection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 48016a5d08ce03b2185757d8615e8774754a8ca97fb3af51e396e47c09132f44
products:
  - Salesforce Platform
---

# Knowledge\_\_DataCategorySelection

Represents a data category that classifies an article. This object is available in API version 39.0 and later.

**note:** By default, the prefix for this object name is `Knowledge` and that is the value shown in this reference. However, this prefix can be modified by changing the Object Name for the Knowledge\_\_kav object in Object Manager.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules

Lightning Knowledge must be enabled in your org.

## Fields

### DataCategoryGroupName

- **Type**: datacategorygroupreference
- **Properties**: Create
- **Description**: Unique name of the data category group which has categories associated with the article.

### DataCategoryName

- **Type**: datacategorygroupreference
- **Properties**: Create
- **Description**: Unique name of the data category associated with the article.

### ParentId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: ID of the article associated with the data category selection.

## Usage

Every article in Salesforce Knowledge can be categorized. A data category selection represents a category that has been selected to classify an article. You can use this object to query and manage article categorization in your organization. Client applications can create a categorization for an article with a Draft status. They can also delete and query article categorizations.

**note:** When using this object to classify an article, you can't select both a category (for example USA) and one of its descendants (California) or ascendant categories (North America). In this case, only the first category is selected.
