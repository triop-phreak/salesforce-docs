---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b30ba42664ecc7ec249a25416bd86175769ad9b40573a7e102b12b292762b7eb
title: LightningMessageChannel
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-lightningmessagechannel.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-lightningmessagechannel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 549473d4f77c11184f0bf7027197894a0e1eeca14bb4cdbae0c8d5cc322b8bc1
products:
  - Salesforce Platform
---
# LightningMessageChannel

Represents the metadata associated with a Lightning Message Channel. A Lightning Message Channel represents a secure channel to communicate across UI technologies, such as Lightning Web Components, Aura Components, and Visualforce.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

**note:** Before you include a Lightning Message Channel in a managed package, review these considerations.

- To pass the [AppExchange Security Review](https://developer.salesforce.com/docs/atlas.en-us.packagingGuide.meta/packagingGuide/security_review_guidelines.htm), you must set the `isExposed` field to `false`.
- If you set the `isExposed` field to `true`, you can’t change the value to `false` at a later time. This consideration applies to Lightning Message Channels in managed packages and Lightning Message Channels that other components reference.
- Visualforce supports only Lightning Message Channels where `isExposed` is `true`, so managed packages with a Lightning Message Channel in Visualforce can’t pass the AppExchange Security Review. See [Considerations and Limitations](https://developer.salesforce.com/docs/atlas.en-us.pages.meta/pages/message_channel_considerations.htm) in the *Visualforce Developer Guide*.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

LightningMessageChannel components have the suffix `.messageChannel` and are stored in the `messageChannels` folder.

## Version

Introduced in API version 47.0.

## Fields

### description

- **Type:** string
- **Required:** No
- **Description:** The description of the Lightning Message Channel.

### isExposed

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether a Lightning Message Channel is exposed to components in other namespaces (`true`) or not (`false`). The default value is `false`.

### lightningMessageFields

- **Type:** [LightningMessageField[]](#lightningmessagefield-type)
- **Required:** No
- **Description:** A list of message payload fields for a given Lightning Message Channel.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. The label for a Lightning Message Channel.

## LightningMessageField Type

Represents a message payload field for a given Lightning Message Channel.

### Fields

#### description

- **Type:** string
- **Required:** No
- **Description:** The description for a Lightning Message Field.

#### fieldName

- **Type:** string
- **Required:** Yes
- **Description:** Required. Unique identifier of the Lightning Message Field.

## Declarative Metadata Sample Definition

Here’s a simple example of a LightningMessageChannel component.

```
<?xml version="1.0" encoding="UTF-8"?>
<LightningMessageChannel xmlns="http://soap.sforce.com/2006/04/metadata">
    <masterLabel>SampleMessageChannel</masterLabel>
    <isExposed>true</isExposed>
    <description>This is a sample Lightning Message Channel.</description>
</LightningMessageChannel>
```

Here’s an example of a LightningMessageChannel component with LightningMessageFields.

```
<?xml version="1.0" encoding="UTF-8"?>
<LightningMessageChannel xmlns="http://soap.sforce.com/2006/04/metadata">
    <masterLabel>SampleMessageChannel</masterLabel>
    <isExposed>true</isExposed>
    <description>This is a sample Lightning Message Channel.</description>
    <lightningMessageFields>
        <fieldName>recordId</fieldName>
        <description>This is the record Id that changed</description>
    </lightningMessageFields>
    <lightningMessageFields>
        <fieldName>recordData</fieldName>
        <description>The current data representing the record that changed</description>
    </lightningMessageFields>
</LightningMessageChannel>
```

Here’s an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>LightningMessageChannel</name>
    </types>
    <version>47.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

