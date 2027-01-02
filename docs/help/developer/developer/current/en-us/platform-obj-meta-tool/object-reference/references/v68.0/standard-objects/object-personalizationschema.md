---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eba46b6eb609ae0aa49ccd8c3bb2bfe1edd30452c25e799fc50627793c1fb100
title: PersonalizationSchema
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-personalizationschema.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-personalizationschema.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f6cdbe2c54b311f5c22ed6046bd9f87fe85abb5bbe751706cdc94cb176db7da5
products:
  - Salesforce Platform
---
# PersonalizationSchema

Represents a personalization response template that’s used when you build a personalization decision.

## Version

Introduced in API version 61.0.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Fields

### ContentObjectId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** ContentObject
- **Relationship type:** relationship
- **Refers to:** MktDataModelObject

### DataSpaceId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** Unique identifier that refers to the data space where a response template's resources originate. This is a required field.
- **Relationship name:** DataSpace
- **Relationship type:** relationship
- **Refers to:** DataSpace

### Description

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Text description of the response template. This is an optional field.

### DeveloperName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** System or user-generated API name for the personalization response template. This is a required field.

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** The text label that identifies the personalization response template.

### PersonalizationSchemaDefId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Relationship name:** PersonalizationSchemaDef
- **Relationship type:** relationship
- **Refers to:** PersonalizationSchemaDef

### PersonalizationType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Indicates the kind of personalization content to present. The default value is Recommendations, and the accepted values are ManualContent and Recommendations.

## Usage

A response template outlines the attributes that ‌marketers use to configure the personalization response. It defines an expected format and shape for all decision response data.

- For a recommendation-focused personalization, the response template can include an optional placeholder attribute to include header text before a set of recommendations.
- For a ‌manual content personalization, the response template can include placeholders for background images, links, call-to-action text, and so on.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [PersonalizationSchemaChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

- [PersonalizationSchemaFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [PersonalizationSchemaHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [PersonalizationSchemaOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [PersonalizationSchemaShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

