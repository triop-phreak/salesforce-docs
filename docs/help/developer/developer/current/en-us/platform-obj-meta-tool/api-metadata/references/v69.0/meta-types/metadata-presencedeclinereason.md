---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 699484c212c4bd9735532f34ae13f4f96de8a9294924ab450f5bb9fa91ba8bfd
title: PresenceDeclineReason
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-presencedeclinereason.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-presencedeclinereason.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c16d8ae0108b57e6f09a511b0366b1a1298cc75d90147793dd195755bc12bffe
products:
  - Salesforce Platform
---
# PresenceDeclineReason

Represents an Omni-Channel decline reason that agents can select when declining work requests.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

PresenceDeclineReason components have the suffix `.presenceDeclineReason` and are stored in the `presenceDeclineReasons` folder.

## Version

Introduced in API version 44.0.

## Special Access Rules

This type is available only if Omni-Channel is enabled in your org.

## Fields

### label

- **Type:** string
- **Required:** Yes
- **Description:** The label for the decline reason.

## Declarative Metadata Sample Definition

The following is an example of a PresenceDeclineReason component.

```
<?xml version="1.0" encoding="UTF-8"?>
<PresenceDeclineReason xmlns="http://soap.sforce.com/2006/04/metadata">
    <label>Incorrect queue</label>
</PresenceDeclineReason>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>PresenceDeclineReason</name>
    </types>
    <version>44.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

