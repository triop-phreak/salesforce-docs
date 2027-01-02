---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 921eec696b5f909d8a05761e0a7c103d2121871fa3cbff2e3e10dd1af31232c3
title: IndustriesRepossessionSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/automotive-cloud/guides/automotive-cloud/auto-metadata-api-industriesrepossessionsettings.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/auto-metadata-api-industriesrepossessionsettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a645fe39795e316eb70ca10a854136a447c4b2f535c6ae98b7f96139ae28ea08
products:
  - Manufacturing
---

<a id="auto_metadata_api_industriesrepossessionsettings"></a>

# IndustriesRepossessionSettings

<a id="industriesrepossessionsettings_shortdesc"></a>

Represents the settings for enabling Repossession Management, Repossession Management components, and the Repossession Management decision table.

This type extends the [Metadata](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/metadata.htm) metadata type and inherits its `fullName` field. In the package manifest, all organization settings metadata types are accessed using the Settings name. See [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm) for more details.

## File Suffix and Directory Location

IndustriesRepossessionSettings values are stored in a single file named IndustriesRepossession.settings in the settings directory.

## Version

IndustriesRepossessionSettings components are available in API version 68.0 and later.

<a id="auto_metadata_api_industriesrepossessionsettings_fields"></a>

## Fields

### enableIndustriesRepossession

- **Field Type**: boolean
- **Description**: Indicates whether Repossession Management is enabled (`true`) or disabled (`false`) for your org.

  Use Repossession Management to manage repossession processes for financial accounts and collection plans, carry out title assessments, and check financial viability and compliance.

- **Default value**: `false`

### enableIndustriesRepossessionComponents

- **Field Type**: boolean
- **Description**: Indicates whether Repossession Management components are enabled (`true`) or disabled (`false`) for your org.

  Use these components to manage repossessions for an item by using repossession management flows, Omniscripts, and Lightning web components.

  To use these components, Repossession Management must be enabled (`enableIndustriesRepossession` is `true`).

- **Default value**: `false`

### enableIndustriesRepossessionDecisionTable

- **Field Type**: boolean
- **Description**: Indicates whether the Repossession Management decision-table feature is enabled (`true`) or disabled (`false`) for your org.

  Enabling this setting attempts to create or update the decision table used to drive repossession management processes. To create the table, Repossession Management and Decision Tables must be enabled.

  Table creation can be skipped or fail while this setting remains enabled. For example, creation can be skipped when Repossession Management is enabled in the same deployment.

- **Default value**: `false`

<a id="auto_metadata_api_industriesrepossessionsettings_declarative_metadata_sample_definition"></a>

## Declarative Metadata Sample Definition

The following is an example of an IndustriesRepossessionSettings component.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<IndustriesRepossessionSettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <enableIndustriesRepossession>true</enableIndustriesRepossession>
    <enableIndustriesRepossessionComponents>true</enableIndustriesRepossessionComponents>
    <enableIndustriesRepossessionDecisionTable>true</enableIndustriesRepossessionDecisionTable>
</IndustriesRepossessionSettings>
```

The following is an example `package.xml` that references the previous definition.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>IndustriesRepossession</members>
        <name>Settings</name>
    </types>
    <version>68.0</version>
</Package>
```
