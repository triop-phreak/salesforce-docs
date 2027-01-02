---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3f5c102ef6dfd99956387012f1747dd4355fae4f5f87df61fb1cf67a641f691b
title: IndustriesSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/metadata-apis/netzero-cloud-meta-industriessettings.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-cloud-meta-industriessettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3b9060c4f8f08d22af0df24d2f9daec2a9c17528f37a0ac3dbb480c6b17fbd0c
products:
  - Net Zero
---

# IndustriesSettings

Represents settings for Net Zero Cloud.

This type extends the [Metadata](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/metadata.htm) metadata type and inherits its `fullName` field.

In the package manifest, all organization settings metadata types are accessed using the Settings name. See [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm) for more details.

## File Suffix and Directory Location

IndustriesSettings are stored in a single file named `Industries.settings` in the `settings` directory.

## Version

Industries settings for Net Zero Cloud are available in API version 54.0 and later.

## Special Access Rules

Users need Net Zero Cloud permissions to access the settings available in editions with the Net Zero Cloud Starter and Net Zero Cloud Growth licenses.

**See Also**  


-   [*Set Up and Maintain Net Zero Cloud*: Enable Net Zero Cloud Settings](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_enable_add_netzero_settings.htm&type=5)
-   [*Set Up and Maintain Net Zero Cloud*: Enable the Disclosure and Compliance Hub](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_enable_disclosure_and_compliance_hub.htm)

## Fields for Net Zero Cloud

### enableGnrcDisclsFrmwrk

-   **Field Type**: boolean
-   **Description**: Indicates whether the Industries Disclosure and Compliance Hub feature is enabled (`true`) or not (`false`) for your org. Available in API version 57.0 and later in editions where Disclosure and Compliance Hub is enabled.
-   **Default value**: `false`

### enableInformationLibrary

-   **Field Type**: boolean
-   **Description**: Indicates whether the Information Library feature is enabled for your org. Available in API version 59.0 and later in editions where Disclosure and Compliance Hub is enabled.
-   **Default value**: `false`

### enableMaterialityAssessment

-   **Field Type**: boolean
-   **Description**: Indicates whether the Manage Materiality Assessments feature is enabled for your org. Available in API version 59.0 and later in editions where Net Zero Cloud is enabled.
-   **Default value**: `false`

### enableNZCMngEsgPgm

-   **Field Type**: boolean
-   **Description**: Indicates whether the Manage Environmental, Social, and Governance Programs feature is enabled for your org. Available in API version 59.0 and later in editions where Net Zero Cloud is enabled.
-   **Default value**: `false`

### enableSCAssignFootprint

-   **Field Type**: boolean
-   **Description**: Indicates whether the Assign Carbon Footprint to Energy Use Records feature is enabled for your org. Available in API version 54.0 and later in editions where Net Zero Cloud is enabled.
-   **Default value**: `false`

### enableSCBEIEnabled

-   **Field Type**: boolean
-   **Description**: Indicates whether the Manage Building Energy Intensity feature is enabled for your org. Available in API version 54.0 and later in editions where Net Zero Cloud is enabled.
-   **Default value**: `false`

### enableSCCarbonAccounting

-   **Field Type**: boolean
-   **Description**: Indicates whether the Manage Carbon Accounting feature is enabled for your org. Available in API version 54.0 and later in editions where Net Zero Cloud is enabled.
-   **Default value**: `false`

### enableSCCarbonCreditAlloc

-   **Field Type**: boolean
-   **Description**: Indicates whether the Allocate Carbon Credits to offset the unavoidable emissions feature is enabled for your org. Available in API version 56.0 and later in editions where Net Zero Cloud is enabled.
-   **Default value**: `false`

### enableSCCreateFootprint

-   **Field Type**: boolean
-   **Description**: Indicates whether the Auto-Create Carbon Footprints feature is enabled for your org. Available in API version 54.0 and later in editions where Net Zero Cloud is enabled.
-   **Default value**: `false`

### enableSCDGF

-   **Field Type**: boolean
-   **Description**: Indicates whether the Manage Data Gaps feature is enabled for your org. Available in API version 54.0 and later in editions where Net Zero Cloud is enabled.
-   **Default value**: `false`

### enableSCExpansionUseCase

-   **Field Type**: boolean
-   **Description**: Indicates whether the Manage Carbon Accounting for Extended Organizational Boundaries feature is enabled for your org. Available in API version 57.0 and later in editions where Net Zero Cloud is enabled.
-   **Default value**: `false`

### enableSCExternalEngMgmt

-   **Field Type**: boolean
-   **Description**: Indicates whether the Manage Supplier Sustainability Data feature is enabled for your org. Available in API version 54.0 and later in editions where Net Zero Cloud is enabled.
-   **Default value**: `false`

### enableSCEmssnsForecasting

-   **Field Type**: boolean
-   **Description**: Indicates whether the Manage Carbon Emissions Forecast feature is enabled for your org. Available in API version 54.0 and later in editions where Net Zero Cloud is enabled.
-   **Default value**: `false`

### enableSCSNGManagement

-   **Field Type**: boolean
-   **Description**: Indicates whether the Manage Social and Governance feature is enabled for your org. Available in API version 57.0 and later in editions where Net Zero Cloud is enabled.
-   **Default value**: `false`

### enableSCScope3HubEnabled

-   **Field Type**: boolean
-   **Description**: Indicates whether the Manage Scope 3 Procurement Hub feature is enabled for your org. Available in API version 54.0 and later in editions where Net Zero Cloud is enabled.
-   **Default value**: `false`

### enableSCTargetSetting

-   **Field Type**: boolean
-   **Description**: Indicates whether the Manage Emissions Target feature is enabled for your org. Available in API version 54.0 and later in editions where Net Zero Cloud is enabled.
-   **Default value**: `false`

### enableSCWasteManagement

-   **Field Type**: boolean
-   **Description**: Indicates whether the Manage Waste-Related Data feature is enabled for your org. Available in API version 54.0 and later in editions where Net Zero Cloud is enabled.
-   **Default value**: `false`

### enableSCWaterManagement

-   **Field Type**: boolean
-   **Description**: Indicates whether the Manage Water-Related Data feature is enabled for your org. For example, water consumption, withdrawal, and discharge. Available in API version 56.0 and later in editions where Net Zero Cloud is enabled.
-   **Default value**: `false`

### enableSustainabilityCloud

-   **Field Type**: boolean
-   **Description**: Indicates whether the Net Zero Cloud feature is enabled for your org. Available in API version 54.0 and later in editions where Net Zero Cloud is enabled.
-   **Default value**: `false`

## Declarative Metadata Sample Definition

The following is an example of a Industries.Settings metadata file.


```xml
<?xml version="1.0" encoding="UTF-8"?>
<IndustriesSettings xmlns="http://soap.sforce.com/2006/04/metadata">
   <enableGnrcDisclsFrmwrk>false</enableGnrcDisclsFrmwrk>
   <enableMaterialityAssessment>false</enableMaterialityAssessment>
   <enableNZCMngEsgPgm>false</enableNZCMngEsgPgm>
   <enableSCAssignFootprint>true</enableSCAssignFootprint>
   <enableSCBEIEnabled>true</enableSCBEIEnabled>
   <enableSCDGF>true</enableSCDGF>
   <enableSCCarbonAccounting>true</enableSCCarbonAccounting>
   <enableSCCarbonCreditAlloc>true</enableSCCarbonCreditAlloc>
   <enableSCCreateFootprint>true</enableSCCreateFootprint>
   <enableSCScope3HubEnabled>true</enableSCScope3HubEnabled>
   <enableSCEmssnsForecasting>true</enableSCEmssnsForecasting>
   <enableSCTargetSetting>true</enableSCTargetSetting>
   <enableSCExternalEngMgmt>true</enableSCExternalEngMgmt>
   <enableSCWasteManagement>true</enableSCWasteManagement>
   <enableSCWaterManagement>true</enableSCWaterManagement>
   <enableSustainabilityCloud>true</enableSustainabilityCloud>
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

