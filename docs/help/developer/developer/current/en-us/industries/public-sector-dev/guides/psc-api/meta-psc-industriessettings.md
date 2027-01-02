---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c2ce5da74531a8166051d6f00a22ebd8ab29ea475f38bad90003c7cf50b06027
title: IndustriesSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/meta-psc-industriessettings.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/meta-psc-industriessettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 38801601584c26365e7b6b1d729103b71b97abcde712d3dbb024a5c9d15164d9
products:
  - Public Sector
---

# IndustriesSettings

Represents settings for Public Sector Solutions Cloud.

This type extends the [Metadata](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/metadata.htm) metadata type and inherits its `fullName` field.

In the package manifest, all organization settings metadata types are accessed using the Settings name. See [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm) for more details.

## File Suffix and Directory Location

IndustriesSettings are stored in a single file named `Industries.settings` in the `settings` directory.

## Version

Industries settings for Public Sector Solutions Cloud are available in API version 57.0 and later.

## Fields

See the [IndustriesSettings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_industriessettings.htm) metadata type in the Metadata API Developer Guide.

## Declarative Metadata Sample Definition

The following is an example of the Industries.Settings metadata file.


```xml
<?xml version="1.0" encoding="UTF-8"?>
<IndustriesSettings xmlns="http://soap.sforce.com/2006/04/metadata">
   <enableBenefitAndGoalSharingPref>true</enableMultipleTopicsForShiftsOrgPref>
   <enableBenefitManagementPreference>true</enableMultipleTopicsForShiftsOrgPref>
   <enableCarePlansPreference>true</enableCarePlansPreference>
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
   <version>57.0</version>
</Package>
```

