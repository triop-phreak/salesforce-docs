---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 63f8a58438dcd3d64e7ce606950aa75adf9f57245f7cea8cab0a8835743b7f75
title: IndustriesFieldServiceSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/mfg-industriesfieldservicesettings.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/mfg-industriesfieldservicesettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b8401c32cb9ac46ba7459afac921b294da169e74b7e48b73f83c681eee7e7296
products:
  - Manufacturing
---

# IndustriesFieldServiceSettings

Represents the settings for enabling Manufacturing cloud features like Industries Field Services and Product Service Campaign Management.

This type extends the Metadata metadata type and inherits its `fullName` field. In the package manifest, all the settings metadata types for the org are accessed using the “Settings” name. See [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm) for more details.

## File Suffix and Directory Location

IndustriesFieldServiceSettings values are stored in the IndustriesFieldServiceSettings.settings file in the `settings` directory.

## Version

IndustriesFieldServiceSettings components are available in API version 60.0 and later.

## Fields

### enableAutomotiveServiceCampaignManagement

-   **Field Type**: boolean
-   **Description**: Indicates whether the predefined components for Product Service Campaign Management feature of Manufacturing cloud is enabled (`true`) or disabled (`false`) for your org. This field is available from API version 65.0 and later.
-   **Default value**: `false`

### enableIndustriesFieldService

-   **Field Type**: boolean
-   **Description**: Indicates whether the predefined components for Industries Field Services feature of Manufacturing cloud is enabled (`true`) or disabled (`false`) for your org.
-   **Default value**: `false`

## Declarative Metadata Sample Definition

The following is an example of an IndustriesFieldServiceSettings component.


```xml
<?xml version="1.0" encoding="UTF-8"?>
<IndustriesFieldServiceSettings xmlns="http://soap.sforce.com/2006/04/metadata">
     <enableAutomotiveServiceCampaignManagement>false</enableAutomotiveServiceCampaignManagement>
     <enableIndustriesFieldService>false</enableIndustriesFieldService>
</IndustriesFieldServiceSettings>
```

The following is an example `package.xml` that references the previous definition.


```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>IndustriesFieldService</members>
        <name>Settings</name>
    </types>
    <version>60.0</version>
</Package>
```

