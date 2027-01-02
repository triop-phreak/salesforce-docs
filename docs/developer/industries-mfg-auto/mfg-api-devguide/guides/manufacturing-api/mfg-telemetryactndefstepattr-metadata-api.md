---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0388a540fed5af0a9215a3f0307997c52b511c4602ced2ecf9d0b0d0e566b384
title: TelemetryActnDefStepAttr
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/mfg-telemetryactndefstepattr-metadata-api.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/mfg-telemetryactndefstepattr-metadata-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2fb5cd0fe91cc52cd2e7e8d148f40fa6b67a0f06213bb92edeb64a8262fc5fe6
products:
  - Manufacturing
---

# TelemetryActnDefStepAttr

Represents the attributes of a telemetry action definition step.

## Parent Type

This type extends the Metadata metadata type and inherits its `fullName` field.

## File Suffix and Directory Location

TelemetryActnDefStepAttr components have the suffix `.TelemetryActnDefStepAttr` and are stored in the `TelemetryActnDefStepAttrs` folder.

## Version

TelemetryActnDefStepAttr components are available in API version 65.0 and later.

## Fields

### allowedValues

-   **Field Type**: string
-   **Description**: The allowed values for the telemetry action definition step attribute.

### attributeName

-   **Field Type**: string
-   **Description**: Required. The name of the telemetry action definition step attribute.

### dataType

-   **Field Type**: TelActnDefStepAttrDataType (enumeration of type string)
-   **Description**: Required. The data type of the telemetry action definition step attribute.

    Values are:

    -   `Boolean`
    -   `Double`
    -   `Float`
    -   `Int16`
    -   `Int32`
    -   `Int8`
    -   `Integer`
    -   `String`
    -   `Uint16`
    -   `Uint32`
    -   `Uint64`
    -   `Uint8`

### description

-   **Field Type**: string
-   **Description**: The description of the telemetry action definition step attribute.

### developerName

-   **Field Type**: string
-   **Description**: The developer’s internal name for the API.

    For example, if you create a record with `MyCustomRecord` name, you cannot create another record with that same name.


### isProtected

-   **Field Type**: boolean
-   **Description**: An auto-generated value that doesn’t impact the behavior of the metadata type.
-   **Default value**: `false`

### masterLabel

-   **Field Type**: string
-   **Description**: Required. A user-friendly name for TelemetryActnDefStepAttr, which is defined when the TelemetryActnDefStepAttr is created.

### maximumValue

-   **Field Type**: double
-   **Description**: The maximum value allowed for the telemetry action definition step attribute.

### minimumValue

-   **Field Type**: double
-   **Description**: The minimum value allowed for the telemetry action definition step attribute.

### telemetryActnDefStep

-   **Field Type**: string
-   **Description**: Required. The telemetry action definition step that this attribute belongs to.

### type

-   **Field Type**: TelemetryActnDefStepAttrType (enumeration of type string)
-   **Description**: Required. The type of the telemetry action definition step attribute.

    Values are:

    -   `Actuator`
    -   `Sensor`

### unitOfMeasure

-   **Field Type**: string
-   **Description**: The unit of measure of the telemetry action definition step attribute.

## Declarative Metadata Sample Definition

The following is an example of a TelemetryActnDefStepAttr component.


```xml
<?xml version="1.0" encoding="UTF-8"?>
<TelemetryActnDefStepAttr xmlns="http://soap.sforce.com/2006/04/metadata">
    <allowedValues>INACTIVE,CLOSE,OPEN</allowedValues>
    <attributeName>Position</attributeName>
    <dataType>int8</dataType>
    <description>sliding action such as window.</description>
    <developerName>HoodStatusControl_HoodPositionStep_Position</developerName>
    <isProtected>false</isProtected>
    <masterLabel>Hood Position Control</masterLabel>
    <telemetryActnDefStep>HoodStatusControl_HoodPositionStep</telemetryActnDefStep>
    <type>Actuator</type>
    <unitOfMeasure>Action</unitOfMeasure>
</TelemetryActnDefStepAttr>
```

The following is an example `package.xml` that references the previous definition.


```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>TelemetryActnDefStepAttr</name>
    </types>
    <version>65.0</version>
</Package>
```

