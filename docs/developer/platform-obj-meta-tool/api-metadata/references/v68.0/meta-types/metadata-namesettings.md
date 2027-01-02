---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 75bf9b90d1adf2650223d89fa2db04cc7ad65f2e18599f6099ddb1b12933ca95
title: NameSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-namesettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-namesettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 971156c919a20c71d5b192bf0fb3c2e09920a142394d5300d4333ffad5824f0e
products:
  - Salesforce Platform
---
# NameSettings

Enables or disables the formal name, middle name, and suffix attributes for these person objects: Contact, Lead, Person Account, and User.

In the package manifest, all organization settings metadata types are accessed using the Settings name. See Settings for details.

You can’t enable local name fields programmatically via the Metadata API. For more information about enabling local fields, see [Local Name Fields](https://help.salesforce.com/s/articleView?id=xcloud.admin_local_name_fields.htm) and [Enable ‘Local Name’ Fields](https://help.salesforce.com/s/articleView?id=000386837&type=1).

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

NameSettings values are stored in a single file named `Name.settings` in the `settings` folder. The `.settings` files are different from other named components because there’s only one settings file for each settings component.

## Version

Introduced in API version 31.0.

## Fields

### enableInformalName

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 48.0
- **Description:** Reserved for internal use.

### enableMiddleName

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether middle names are enabled (`true`) or disabled (`false`) for person objects.

### enableNameSuffix

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether suffixes are enabled (`true`) or disabled (`false`) for person objects.

## Declarative Metadata Sample Definition

This example shows a NameSettings component.

```
<?xml version="1.0" encoding="UTF-8"?>
<NameSettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <enableMiddleName>true</enableMiddleName>
    <enableNameSuffix>false</enableNameSuffix>
</NameSettings>
```

This example `package.xml` manifest references the NameSettings definitions.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>Name</members>
        <name>Settings</name>
    </types>
    <version>31.0</version>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

