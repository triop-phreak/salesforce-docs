---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4bb72a0354de41ddb5662a7dacac4941536f224f46a1a900e1a11c8575d04884
title: Settings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types-general/meta-settings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/meta-settings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: da068bbf6931def38299345694ed22176557acdab653c49240b82edceda1b204
products:
  - Salesforce Platform
---

# Settings

Represents the organization settings related to a feature. For example, your password policies, session settings and network access controls are all available in the SecuritySettings component type.

Not all feature settings are available in the Metadata API. See [Unsupported Metadata Types](https://developer.salesforce.com/docs/platform/guides/introduction/meta-unsupported-types.md) for information on which feature settings are not available.

Settings can be accessed using the specific component member or via wildcard. For example, in the package manifest file you would use the following section to access SecuritySettings:



```xml
    <types>
        <members>Security</members>
        <name>Settings</name>
    </types>
```

The member format when used in the package manifest is the component metadata type name without the “Settings” suffix, so in the preceding example “Security” is used instead of “SecuritySettings”.

## File Suffix and Directory Location

Each settings component gets stored in a single file in the `settings` directory of the corresponding package directory. The filename uses the format `Setting feature.settings`. For example, the SecuritySettings file would be `Security.settings`. See “File Suffix and Directory Location” information for the individual settings components to determine the exact filename.

## Version

Settings is available in API version 27.0 and later. See the version information for the individual setting component to determine which API version the settings component became available.

## Declarative Metadata Sample Definition

The following is an example package manifest used to deploy or retrieve only the MobileSettings for an organization:



```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>Mobile</members>
        <name>Settings</name>
    </types>
    <version>27.0</version>
</Package>
```

The following is an example package manifest used to deploy or retrieve all the available settings metadata for an organization, using a wildcard:



```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>Settings</name>
    </types>
    <version>27.0</version>
</Package>
```
