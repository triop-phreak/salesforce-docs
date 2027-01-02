---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8a7614ae8e20b19c03f54dd6a53afb28c7844008ed9aadc93500571e0e19a16b
title: TelemetryDefinitionVersion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/mfg-telemetrydefinitionversion-metadata-api.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/mfg-telemetrydefinitionversion-metadata-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 278c144e5df975c622b32a03d2eb2f3736a9b68c5016381e1347beeed1f2bc70
products:
  - Manufacturing
---

# TelemetryDefinitionVersion

Represents a version of the structure of a telemetry signal sent from a connected asset or vehicle.

## Parent Type

This type extends the Metadata metadata type and inherits its `fullName` field.

## File Suffix and Directory Location

TelemetryDefinitionVersion components have the suffix `.TelemetryDefinitionVersion` and are stored in the `TelemetryDefinitionVersions` folder.

## Version

TelemetryDefinitionVersion components are available in API version 65.0 and later.

## Fields

### description

-   **Field Type**: string
-   **Description**: The description of the telemetry definition version.

### developerName

-   **Field Type**: string
-   **Description**: The developer’s internal name for the API.

    For example, if you create a record with `MyCustomRecord` name, you cannot create another record with that same name.


### isActive

-   **Field Type**: boolean
-   **Description**: Indicates whether the telemetry definition version is active (true) or not (false).
-   **Default value**: `false`

### isProtected

-   **Field Type**: boolean
-   **Description**: An auto-generated value that doesn’t impact the behavior of the metadata type.
-   **Default value**: `false`

### masterLabel

-   **Field Type**: string
-   **Description**: Required. A user-friendly name for TelemetryDefinitionVersion, which is defined when the TelemetryDefinitionVersion is created.

### telemetryComponentStructure

-   **Field Type**: string
-   **Description**: The structure of the components in the telemetry definition that send signals, represented in a JSON format.

### telemetryDefinition

-   **Field Type**: string
-   **Description**: Required. The telemetry definition that's associated with the telemetry definition version.

### versionNumber

-   **Field Type**: int
-   **Description**: Required. The version number of the telemetry definition version.

## Declarative Metadata Sample Definition

The following is an example of a TelemetryDefinitionVersion component.


```xml
<?xml version="1.0" encoding="UTF-8"?>
<TelemetryDefinitionVersion xmlns="http://soap.sforce.com/2006/04/metadata">
    <description>Initial version of vehicle engine monitoring telemetry definition</description>
    <developerName>VehicleEngineMonitoringv1</developerName>
    <isActive>false</isActive>
    <isProtected>false</isProtected>
    <masterLabel>Vehicle Engine Monitoring v1.0</masterLabel>
    <telemetryComponentStructure>ewogICAgIlZlaGljbGUiOiB7CiAgICAgICAgImNoaWxkcmVuIjogewogICAgICAgICAgICAiQm9keSI6IHsKICAgICAgICAgICAgICAgICJjaGlsZHJlbiI6IHsKICAgICAgICAgICAgICAgICAgICAiSG9vZCI6IHsKICAgICAgICAgICAgICAgICAgICAgICAgImNoaWxkcmVuIjogewogICAgICAgICAgICAgICAgICAgICAgICAgICAgIlBvc2l0aW9uIjogewogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICJjb21tZW50IjogIi4iLAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICJkYXRhdHlwZSI6ICJ1aW50OCIsCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgImRlc2NyaXB0aW9uIjogIkl0ZW0gcG9zaXRpb24uIDAgPSBTdGFydCBwb3NpdGlvbiAxMDAgPSBFbmQgcG9zaXRpb24uIiwKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAibWF4IjogMTAwLAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICJtaW4iOiAwLAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICJ0eXBlIjogImFjdHVhdG9yIiwKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAidW5pdCI6ICJwZXJjZW50IgogICAgICAgICAgICAgICAgICAgICAgICAgICAgfSwKICAgICAgICAgICAgICAgICAgICAgICAgICAgICJTd2l0Y2giOiB7CiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgImFsbG93ZWQiOiBbCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICJJTkFDVElWRSIsCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICJDTE9TRSIsCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICJPUEVOIiwKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIk9ORV9TSE9UX0NMT1NFIiwKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIk9ORV9TSE9UX09QRU4iCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgXSwKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAiZGF0YXR5cGUiOiAic3RyaW5nIiwKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAiZGVzY3JpcHRpb24iOiAic2xpZGluZyBhY3Rpb24gc3VjaCBhcyB3aW5kb3cuIiwKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAidHlwZSI6ICJhY3R1YXRvciIKICAgICAgICAgICAgICAgICAgICAgICAgICAgIH0KICAgICAgICAgICAgICAgICAgICAgICAgfSwKICAgICAgICAgICAgICAgICAgICAgICAgImNvbW1lbnQiOiAiIiwKICAgICAgICAgICAgICAgICAgICAgICAgImRlc2NyaXB0aW9uIjogIkhvb2Qgc3RhdHVzIiwKICAgICAgICAgICAgICAgICAgICAgICAgInR5cGUiOiAiYnJhbmNoIgogICAgICAgICAgICAgICAgICAgIH0KICAgICAgICAgICAgICAgIH0sCiAgICAgICAgICAgICAgICAiZGVzY3JpcHRpb24iOiAiQWxsIGJvZHkgY29tcG9uZW50cy4iLAogICAgICAgICAgICAgICAgInR5cGUiOiAiYnJhbmNoIgogICAgICAgICAgICB9CiAgICAgICAgfSwKICAgICAgICAiZGVzY3JpcHRpb24iOiAiSGlnaC1sZXZlbCB2ZWhpY2xlIGRhdGEuIiwKICAgICAgICAidHlwZSI6ICJicmFuY2giCiAgICB9Cn0=</telemetryComponentStructure>
    <telemetryDefinition>VehicleEngineMonitoring</telemetryDefinition>
    <versionNumber>1</versionNumber>
</TelemetryDefinitionVersion>
```

The following is an example `package.xml` that references the previous definition.


```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>TelemetryDefinitionVersion</name>
    </types>
    <version>65.0</version>
</Package>
```

