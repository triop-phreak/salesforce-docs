---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0a5451706a6d2eccf5e60c5b6702d219a8793a5086a8e7d7489e3cfa7f3ace0b
title: FunctionReference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-functionreference.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-functionreference.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: def04b83ee25e65cf89452b176dc3fb7db35a1c26e60154d4ce21a12f35504a9
products:
  - Salesforce Platform
---

# FunctionReference

Represents information about a deployed Salesforce Function that can be invoked from the org.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

FunctionReference does not support direct access and should be managed using Salesforce CLI commands associated with Functions. A FunctionReference component file has the suffix `.functions` and is stored in the `functions` directory.

## Version

Introduced in API version 52.0.

## Special Access Rules

FunctionReference components can’t be used directly. Always use Salesforce CLI commands associated with Functions to properly deploy Functions and associate Functions with orgs. Attempting to manipulate FunctionReference components directly without using Functions CLI commands is not supported.

## Fields

### access

- **Type:** string
- **Required:** No

### description

- **Type:** string
- **Required:** No
- **Description:** Represents the description of the Salesforce Function.

### imageReference

- **Type:** string
- **Required:** No

### label

- **Type:** string
- **Required:** No
- **Description:** Represents the label for the Salesforce Function.

### permissionSet

- **Type:** string
- **Required:** No
- **Description:** Represents a set of permissions that's used to control org resources that the Function has access to.

