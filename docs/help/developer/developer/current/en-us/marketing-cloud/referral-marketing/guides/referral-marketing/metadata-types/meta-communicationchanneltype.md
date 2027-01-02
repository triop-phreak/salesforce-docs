---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 122e41103fa4f9e847f2f8a6009fbbef2aa4eb0d21d1d5a6a36f61acac80758d
title: CommunicationChannelType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/referral-marketing/guides/referral-marketing/metadata-types/meta-communicationchanneltype.md
canonical_url: https://developer.salesforce.com/docs/marketing/referral-marketing/guide/meta-communicationchanneltype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 07ceb4fe16c32da2bac4e9484d494fcbddec6e143ffc7a099fd9177cc7fa5041
products:
  - Marketing
---

# CommunicationChannelType

Represents the channel type, such as WhatsApp or Telegram that's used for communication.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends the [Metadata](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/metadata.htm) metadata type and inherits its `fullName` field.

## File Suffix and Directory Location

CommunicationChannelType components have the suffix `.communicationChannelType` and are stored in the `communicationChannelTypes` folder.

## Version

CommunicationChannelType components are available in API version 63.0 and later.

## Special Access Rules

To use this metadata type, your org must have at least one of these features enabled:

-   Industries Offer Management
-   Industries Referral Marketing

## Fields

### `channelName`

**Field Type:** string

**Description:** Required. Name of the channel that's used for communication, such as WhatsApp or Telegram.

### `masterLabel`

**Field Type:** string

**Description:** Required. A user-friendly name for communication channel type, which is defined when the communication channel type is created.

## Declarative Metadata Sample Definition

The following is an example of a CommunicationChannelType component.


```xml
<?xml version="1.0" encoding="UTF-8"?>
<CommunicationChannelType xmlns="http://soap.sforce.com/2006/04/metadata">
    <masterLabel>Test1</masterLabel>
    <channelName>WhatsApp</channelName>
</CommunicationChannelType>
```

The following is an example `package.xml` that references the previous definition.


```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>CommunicationChannelType</name>
    </types>
    <version>68.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

