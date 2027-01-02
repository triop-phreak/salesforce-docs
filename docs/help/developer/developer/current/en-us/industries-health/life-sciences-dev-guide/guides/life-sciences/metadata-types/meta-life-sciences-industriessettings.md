---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c90a455bde89e3d60fa9db22551baa24a4d5ee0fa0b870c7809df1dadf20469d
title: IndustriesSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/metadata-types/meta-life-sciences-industriessettings.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/meta-life-sciences-industriessettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ff38c8b4b7ce7455dabcbca107e9668c299c8db8483c1f547be2201e8270c744
products:
  - Life Sciences
---

# IndustriesSettings

Represents settings for Life Sciences Cloud.

In the package manifest, all organization settings metadata types are accessed using the Settings name. See [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm) for details.

## Parent Type

This type extends the [Metadata](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/metadata.htm) metadata type and inherits its `fullName` field.

## File Suffix and Directory Location

IndustriesSettings are stored in a single file named `Industries.settings` in the `settings` directory.

## Version

The settings for Life Sciences Cloud are available in API version 61.0 and later.

## Fields for Life Sciences Cloud

See the [IndustriesSettings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_industriessettings.htm) metadata type in the Metadata API Developer Guide.

### enableLifeSciFreeTextMonitoring

-   **Field Type**: Organization preference
-   **Description**: Enables free-form text monitoring in Life Sciences Cloud and access to the policy violation logs.

## Declarative Metadata Sample Definition

The following is an example of a Industries.Settings metadata file.


```xml
<?xml version="1.0" encoding="UTF-8"?>
<IndustriesSettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <enableLifeSciencesClinialTrailManagement>true</enableLifeSciencesClinialTrailManagement>
    <enableAdverseEvents>true</enableAdverseEvents>
    <enableTrialManagementRandomization>true</enableTrialManagementRandomization>
    <enableLifeSciFreeTextMonitoring>true</enableLifeSciFreeTextMonitoring>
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
    <version>68.0</version>
</Package>
```

