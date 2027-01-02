---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 52c7f908ef26a6db86b653fc15368482e7ccf457861e990c074bf529808e6ef3
title: IndustriesAutomotiveSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/automotive-cloud/guides/automotive-cloud/auto-metadata-api-industriesautomotivesettings.md
canonical_url: https://developer.salesforce.com/docs/industries/automotive-cloud/guide/auto-metadata-api-industriesautomotivesettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4283ae7993420521f30ecbe9fabeea0071dfb40b86806b2d31c681cb517c1be3
products:
  - Automotive
---

# IndustriesAutomotiveSettings

Represents the settings for enabling features like Automotive Cloud, Automotive Service Excellence, and Automotive Scheduler.

This type extends the [Metadata](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/metadata.htm) metadata type and inherits its `fullName` field. In the package manifest, all organization settings metadata types are accessed using the Settings name. See [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm) for more details.

## File Suffix and Directory Location

IndustriesAutomotiveSettings values are stored in a single file named IndustriesAutomotive.settings in the settings directory.

## Version

IndustriesAutomotiveSettings components are available in API version 56.0 and later.

## Fields

### enableAutoAgentsPilot

-   **Field Type**: boolean
-   **Description**: Reserved for future use.

### enableAutomotiveAgents

-   **Field Type**: boolean
-   **Description**: Indicates whether the Automotive Agents feature of Automotive Cloud is enabled (`true`) or disabled (`false`) for your org. This field is available from API version 64.0 and later.
-   **Default value**: `false`

### enableAutomotiveServiceAgents

-   **Field Type**: boolean
-   **Description**: Indicates whether the Automotive Service Agents feature of Automotive Cloud is enabled (`true`) or disabled (`false`) for your org. This field is available from API version 67.0 and later.
-   **Default value**: `false`

### enableAutomotiveAppraisals

-   **Field Type**: boolean
-   **Description**: Indicates whether the automotive components for Appraisal Management feature of Automotive Cloud is enabled (`true`) or disabled (`false`) for your org. This field is available from API version 63.0 and later.
-   **Default value**: `false`

### enableAutomotiveCloud

-   **Field Type**: boolean
-   **Description**: Indicates whether the Automotive Cloud is enabled (`true`) or disabled (`false`) for your org. This field is available from API version 56.0 and later.
-   **Default value**: `false`

### enableAutomotiveScheduler

-   **Field Type**: boolean
-   **Description**: Indicates whether the Salesforce Scheduler feature of Automotive Cloud are enabled (`true`) or disabled (`false`) for your org. This field is available from API version 58.0 and later.
-   **Default value**: `false`

### enableAutomotiveServiceExcellence

-   **Field Type**: boolean
-   **Description**: Indicates whether the Service Excellence feature of Automotive Cloud are enabled (`true`) or disabled (`false`) for your org. This field is available from API version 56.0 and later.
-   **Default value**: `false`

### enableConnectedVehSrvcsCmpnt

-   **Field Type**: boolean
-   **Description**: Indicates whether the Connected Vehicle Services component feature of Automotive Cloud is enabled (`true`) or disabled (`false`) for your org. This field is available from API version 63.0 and later.
-   **Default value**: `false`

### enableDealerEssntlsAutomotive

-   **Field Type**: boolean
-   **Description**: Indicates whether the Dealer Essentials for Automotive feature of Automotive Cloud is enabled (`true`) or disabled (`false`) for your org. This field is available from API version 63.0 and later.
-   **Default value**: `false`

### enableGenAiForAutoPilot

-   **Field Type**: boolean
-   **Description**: Reserved for future use.

## Declarative Metadata Sample Definition

The following is an example of a IndustriesAutomotiveSettings component.


```xml
<?xml version="1.0" encoding="UTF-8"?>
<IndustriesAutomotiveSettings xmlns="http://soap.sforce.com/2006/04/metadata">
  <enableAutomotiveAgents>false</enableAutomotiveAgents>
  <enableAutomotiveServiceAgents>false</enableAutomotiveAgents>
  <enableAutomotiveAppraisals>false</enableAutomotiveAppraisals>
  <enableAutomotiveCloud>false</enableAutomotiveCloud>
  <enableAutomotiveScheduler>false</enableAutomotiveScheduler>
  <enableAutomotiveServiceExcellence>false</enableAutomotiveServiceExcellence>
  <enableConnectedVehSrvcsCmpnt>true</enableConnectedVehSrvcsCmpnt>
  <enableDealerEssntlsAutomotive>false</enableAutomotiveScheduler>
</IndustriesAutomotiveSettings>
```

The following is an example `package.xml` that references the previous definition.


```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
  <types>
    <members>IndustriesAutomotiveSettings</members>
    <name>Settings</name>
  </types>
  <version>56.0</version>
</Package>

```

