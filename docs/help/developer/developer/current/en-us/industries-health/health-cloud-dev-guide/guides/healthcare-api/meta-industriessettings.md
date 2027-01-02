---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f52d692c40fdb9de5608bc1286eacf2d93ec86887ae5dfb2508a11079d1c0e09
title: IndustriesSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/meta-industriessettings.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/meta-industriessettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2cb9f54086df88edcffeba11a31869a88d71deb4d78df955fb5aa840ce971855
products:
  - Health
---

# IndustriesSettings

Represents settings for Health Cloud.This type extends the Metadata metadata type and inherits its `fullName` field.

In the package manifest, all organization settings metadata types are accessed using the Settings name. See [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm) for details.

## File Suffix and Directory Location

IndustriesSettings are stored in a single file named `Industries.settings` in the `settings` directory.

## Version

Industries settings are available in API version 47.0 and later.

## Special Access Rules

Users need the Health Cloud permissions to access the settings available in editions with Health Cloud.

## Fields for Health Cloud

See the [IndustriesSettings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_industriessettings.htm) metadata type in the Metadata API Developer Guide.

### ContentDocumentDeletion

-   **Field Type**: Organization preference
-   **Description**: Enable content document deletion after patient discharge summary document generation.

## Declarative Metadata Sample Definition

The following is an example of a Industries.Settings metadata file.


```xml
<?xml version="1.0" encoding="UTF-8"?>
<IndustriesSettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <enableClinicalDataModel>true</enableClinicalDataModel>
    <enableContactCenterAccess>true</enableContactCenterAccess>
    <enableCareMgmtSlackAccess>true</enableCareMgmtSlackAccess>
    <enableCustomFlowsOnExpiryPage>true</enableCustomFlowsOnExpiryPage>
    <enableCustomFlowsOnCycleCount>true</enableCustomFlowsOnCycleCount>
    <enableMultipleCareProgramEnrolleeOrgPref>false</enableMultipleCareProgramEnrolleeOrgPref>
    <enableMedicalDeviceEnabled>true</enableMedicalDeviceEnabled>
    <enableMedicationManagementEnabled>true</enableMedicationManagementEnabled>
    <enableMedRecSetting>true</enableMedRecSetting>
    <enableProviderSearchSyncOrgPref>true</enableProviderSearchSyncOrgPref>
    <enableVisitInventoryEnabled>true</enableVisitInventoryEnabled>
    <ContentDocumentDeletion>true</ContentDocumentDeletion>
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
    <version>47.0</version>
</Package>
```

