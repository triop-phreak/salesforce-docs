---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b49d14372c7ffaee5e472e6dc7a63d30319c0789668bd42da9a3d040c220a125
title: IndustriesSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/grantmaking-dev/guides/metadata-api/grantmaking-industriessettings.md
canonical_url: https://developer.salesforce.com/docs/industries/grantmaking-dev/guide/grantmaking-industriessettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dde1aab28172e8e61ae979017f036825e7af86beeb325cabd8141db350aeb180
products:
  - Nonprofit
---

# IndustriesSettings

Represents the settings for Grantmaking

This type extends the metadata type and inherits its `fullName` field.

In the package manifest, all organization settings metadata types are accessed using the Settings name.

## File Suffix and Directory Location

IndustriesSettings are stored in a single file named `Industries.settings` in the `settings` directory.

## Version

Industries settings for Grantmaking are available in API version 59.0 and later.

## Special Access Rules

Unless noted otherwise, these settings are available only if the Grantmaking license is enabled, Grantmaking is enabled, and the Manage Application system permission is assigned to users.

## Fields

Industries settings for Grantmaking are available in API version 59.0 and later.

### enableCompliantDataSharingForBudget

- **Field Type**: boolean
- **Description**: Indicates whether the Compliant Data Sharing feature is enabled for the Budget object. Available only if the Grantmaking license is enabled and Grantmaking is enabled.
- **Default value**: `false`

### enableCompliantDataSharingForIndividualApplication

- **Field Type**: boolean
- **Description**: Indicates whether the Compliant Data Sharing feature is enabled for the Individual Application object. Available only if the Grantmaking license is enabled and Grantmaking is enabled.
- **Default value**: `false`

### enableCompliantDataSharingForFundingAward

- **Field Type**: boolean
- **Description**: Indicates whether the Compliant Data Sharing feature is enabled for the Funding Award object. Available only if the Grantmaking license is enabled and Grantmaking is enabled.
- **Default value**: `false`

### enableGrantmaking

- **Field Type**: boolean
- **Description**: Indicates whether the Grantmaking feature is enabled. This option can’t be disabled (`false`) once it’s enabled (`true`). Only requires that the Grantmaking license is enabled in the org.
- **Default value**: `false`

## Declarative Metadata Sample Definition

The following is an example of an Industries.Settings metadata file.



```xml
<?xml version="1.0" encoding="UTF-8"?>
<IndustriesSettings xmlns="http://soap.sforce.com/2006/04/metadata">
  <enableGrantmaking>true</enableGrantmaking>
	<enableCompliantDataSharingForBudget>true</enableCompliantDataSharingForBudget>
   <enableCompliantDataSharingForIndividualApplication>true</enableCompliantDataSharingForIndividualApplication>
   <enableCompliantDataSharingForFundingAward>true</enableCompliantDataSharingForFundingAward>
</IndustriesSettings>
```

The following is an example `package.xml` that references the previous definition.



```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
   <types>
       <members>Industries</members>
       <name>Settings</name>
   </types>
   <version>54.0</version>
</Package>
```
