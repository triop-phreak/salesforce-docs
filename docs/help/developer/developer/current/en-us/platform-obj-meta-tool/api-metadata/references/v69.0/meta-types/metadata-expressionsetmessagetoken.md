---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7850261178f6717cdc7ba76c2876eee13c19f58a3dd1c114c4e8f07a726b1274
title: ExpressionSetMessageToken
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-expressionsetmessagetoken.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-expressionsetmessagetoken.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 43a41b50da783c3522e8ff396d4c23f860b61801b00aa2eab0e8f92e820a3214
products:
  - Salesforce Platform
---

# ExpressionSetMessageToken

Represents an interface to retrieve, deploy, create, update, or delete information on Expression Set Message Token.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

ExpressionSetMessageToken components have the suffix `expressionSetMessageToken` and are stored in the `ExpressionSetMessageToken` folder.

## Version

Introduced in API version 59.0.

## Special Access Rules

InteractionCalculation.orgHasBREandDESAccess Org permission set license is required for users to access this metadata type.

## Fields

### description

- **Type:** string
- **Required:** No
- **Description:** Required.

Description of the expression set message token.

### developerName

- **Type:** string
- **Required:** Yes
- **Description:** Required.

Developer name of the expression set message token.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required.

A user-friendly name for ExpressionSetMessageToken, which is defined when the ExpressionSetMessageToken is created.

## Declarative Metadata Sample Definition

The following is an example of an ExpressionSetMessageToken component.

```
<?xml version="1.0" encoding="UTF-8"?>
<ExpressionSetMessageToken xmlns="http://soap.sforce.com/2006/04/metadata">
    <developerName>token</developerName>
    <description>Description</description>
    <masterLabel>token</masterLabel>
</ExpressionSetMessageToken>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>ExpressionSetMessageToken</name>
    </types>
    <version>59.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

