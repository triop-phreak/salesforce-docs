---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8b628a79327a4d60403b69bd924cc8f52c9bd154a3041ac18260eead8f03f041
title: ServicePresenceStatus
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-servicepresencestatus.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-servicepresencestatus.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 528851e2499763c7bcdc101ed48fcc903e5d4be6ef0fad02ba90098b8ce84c9c
products:
  - Salesforce Platform
---
# ServicePresenceStatus

Represents a presence status that can be assigned to a service channel.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

ServicePresenceStatus components have the suffix `.servicePresenceStatus` and are stored in the `servicePresenceStatuses` folder.

## Version

Introduced in API version 44.0.

## Special Access Rules

This type is available only if Omni-Channel is enabled in your org.

## Fields

### channels

- **Type:** [ServiceChannelStatus](#servicechannelstatus-type)
- **Required:** No
- **Description:** Represents the service channels assigned to the presence status. If no service channels are included, the presence status is automatically marked as 'Away' (where `IsAway` is set to `true.)`

### label

- **Type:** string
- **Required:** Yes
- **Description:** The label of the presence status.

## ServiceChannelStatus Type

### Fields

#### channel

- **Type:** string[]
- **Required:** No
- **Description:** Represents the channels assigned to the presence status.

## Declarative Metadata Sample Definition

The following is an example of a ServicePresenceStatus component.

```
<?xml version="1.0" encoding="UTF-8"?>
<ServicePresenceStatus xmlns="http://soap.sforce.com/2006/04/metadata">
    <channels>
        <channel>Case</channel>
    </channels>
    <label>Available for Cases</label>
</ServicePresenceStatus>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>ServicePresenceStatus</name>
    </types>
    <version>44.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

