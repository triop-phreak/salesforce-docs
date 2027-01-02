---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 43cb9bc0b98c39447907dc6967b8f2faabb2ced2f25019c01b816afda68b205e
title: CallCoachingMediaProvider
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-callcoachingmediaprovider.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-callcoachingmediaprovider.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: be7daa315195724b61d18eef9e0eaac0589bf33e79166c2963cb4040adc903c9
products:
  - Salesforce Platform
---
# CallCoachingMediaProvider

Represents the CallCoachingMediaProvider configuration. Use CallCoachingMediaProvider to configure which providers of voice recordings that Einstein Conversation Insights can use. For example, Sales Dialer can provide voice recordings. Einstein Conversation Insights then stores and analyzes call recordings to surface insights and trends in customer conversations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

CallCoachingMediaProvider components have the suffix `.callCoachingMediaProvider` and are stored in the `CallCoachingMediaProvider` folder.

## Version

Introduced in API version 49.0.

## Special Access Rules

You must be a Sales Engagement customer to access this metadata type.

## Fields

### isActive

- **Type:** boolean
- **Required:** Yes
- **Description:** Indicates whether the media provider can upload voice recordings (`true`) or not (`false`).

Default value is `false`.

### providerDescription

- **Type:** string
- **Required:** Yes
- **Description:** Description of the media provider.

### providerName

- **Type:** string
- **Required:** Yes
- **Description:** Name of the media provider.

## Declarative Metadata Sample Definition

The following is an example of a CallCoachingMediaProvider component.

```
<?xml version="1.0" encoding="UTF-8"?>
<CallCoachingMediaProvider xmlns="http://soap.sforce.com/2006/04/metadata">
    <isActive>true</isActive>
    <providerDescription>Salesforce telephony provider</providerDescription>
    <providerName>Dialer</providerName>
</CallCoachingMediaProvider>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>CallCoachingMediaProvider</name>
    </types>
    <version>49.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

