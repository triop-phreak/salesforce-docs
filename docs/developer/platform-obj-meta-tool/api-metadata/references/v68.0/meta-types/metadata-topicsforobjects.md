---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: af29e628af10ab3aff54575588629ff66876be7f8671d42531c82c1372182164
title: TopicsForObjects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-topicsforobjects.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-topicsforobjects.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1e3405c3f32e8cc9aea6fc2e06dc24f10f544d33da97827d6c86047a0f7cc8e9
products:
  - Salesforce Platform
---
# TopicsForObjects

Represents the ability to assign topics to objects or to remove topic assignments.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

TopicsForObjects components have the suffix `.topicsForObjects` and are stored in the `topicsForObjects` folder of the corresponding package directory.

## Version

Introduced in API version 41.0.

## Fields

### enableTopics

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. When true, indicates whether users can assign topics or remove topic assignments. When false, users can’t assign or remove topics.

Upon org creation, this value is true for the following objects:

- Account
- Asset
- Campaign
- Case
- Contact
- Content Document
- Contract
- Event
- Lead
- Opportunity
- Order
- Solution
- Task

For all remaining standard objects and custom objects, the default is false.

### entityApiName

- **Type:** string
- **Required:** Yes
- **Description:** Required. Indicates the object’s API name for enabling topics.

## Declarative Metadata Sample Definition

The following is an example of a TopicsForObjects component.

```
<?xml version="1.0" encoding="UTF-8"?>
<TopicsForObjects xmlns="http://soap.sforce.com/2006/04/metadata">
       <enableTopics>false</enableTopics>
       <entityApiName>Account</entityApiName>
</TopicsForObjects>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
<types>
<members>*</members>
<name>TopicsForObjects</name>
</types>
<version>41.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

