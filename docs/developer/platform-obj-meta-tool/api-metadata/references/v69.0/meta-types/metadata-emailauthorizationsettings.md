---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 216d912049beb49abbee74d8327bfaa9d92d75a8f529cec69335db4e61bcf39c
title: EmailAuthorizationSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-emailauthorizationsettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-emailauthorizationsettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5c5bfa4f66c9286db4fd8864782f3e78fa91a3b2ad8d7c60abf7aa8960a8c404
products:
  - Salesforce Platform
---

# EmailAuthorizationSettings

Represents your org’s email authorization settings.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

In the package manifest, all organization settings metadata types are accessed using the Settings name. See Settings for details.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

`EmailAuthorizationSettings` values are stored in the `EmailAuthorization.settings` file in the `settings` folder. The `.settings` files are different from other named components, because there is only one settings file for each settings component.

## Version

Introduced in API version 66.0.

## Fields

### enableSubstituteFromAddress

- **Type:** boolean
- **Required:** No
- **Description:** If true , Salesforce substitutes the From address to send outbound emails with unverified email domains. The outbound email uses the From address email@***UniqueId***.sfcustomeremail.com, where ***UniqueId*** is your org ID or Experience Cloud site ID. If false, Salesforce users and automations can send messages from Salesforce only when the email domain is verified. The default is false.

## Declarative Metadata Sample Definition

The following is an example of an EmailAuthorizationSettings component.

```
<?xml version="1.0" encoding="UTF-8"?>
<EmailAuthorizationSettings xmlns="http://soap.sforce.com/2006/04/metadata">
  <enableSubstituteFromAddress>true</enableSubstituteFromAddress>
</EmailAuthorizationSettings>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>EmailAuthorization</members>
        <name>Settings</name>
    </types>
    <version>66.0</version>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

