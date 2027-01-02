---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 43c936d927dfc5a55ef71df7582a1157b446062457f2a906e3215a97d1eb982e
title: CustomHttpHeader
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-customhttpheader.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-customhttpheader.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c83214eb7f949855e4b6ed45d84056c4426518edec2329fd84c0839ee9e2f0f9
products:
  - Salesforce Platform
---
# CustomHttpHeader

Represents a custom HTTP header that provides context information from Salesforce such as region, org details, or the role of the person viewing the external object.

## Version

Introduced in API version 43.0.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- As of Spring ’20 and later, only authenticated internal and external users can access this object.

## Fields

### Description

- **Type:** textarea
- **Properties:** Filter, Nillable, Sort
- **Description:** A text description of the header field’s purpose.

### HeaderFieldName

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** Name of the header field. The name must contain at least one alphanumeric character or underscore. It can also include: ! # $ % & ' * + - . ^ _ ` | ~

### HeaderFieldValue

- **Type:** string
- **Properties:** Filter, Sort
- **Description:** A formula that resolves to the value for the header. The values in the formula must evaluate to a string. If the formula resolves to null and an empty string, the header isn’t sent.

### IsActive

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether the custom HTTP header is available to use.

### ParentId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** ID of the entity that the custom HTTP header is related to.

This is a polymorphic relationship field.
- **Relationship name:** Parent
- **Relationship type:** polymorphic
- **Refers to:** [ExternalDataSource](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-externaldatasource.html), [NamedCredential](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-namedcredential.html)

## Usage

For each OData external data source, define up 10 HTTP headers to request data.

**note:** HTTP headers aren’t supported on named credentials.

