---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 358baf1dc4a1fa6fedc9fb40a13fa54c98b03677823feb881b71b6b49f86af26
title: SharingRecalculation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-sharingrecalculation.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-sharingrecalculation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3c51127b6e83ade4706004939f6193c45a5b043b0eba6eb247517eae09a6ad4b
products:
  - Salesforce Platform
---
# SharingRecalculation

Represents Apex classes that recalculate the Apex managed sharing for a specific custom object.

## Version

Sharing recalculations are available in API version 14.0 and later.

## Fields

### className

- **Type:** string
- **Required:** Yes
- **Description:** Required. The Apex class that recalculates the Apex sharing for a custom object. This class must implement the `Database.Batchable` interface.

## Declarative Metadata Sample Definition

The definition of a sharing recalculation in a custom object:

```
<CustomObject xmlns="http://soap.sforce.com/2006/04/metadata">
. . .
    <sharingRecalculations>
        <className>RecruiterRecalculation</className>
    </sharingRecalculations>
 . . .
</CustomObject>
```

## Wildcard Support in the Manifest File

This metadata type doesn’t support the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

