---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c0702b13ff081153158b6d88ad56a45578153bea86e6749d14760d7633a4feb0
title: TelemetryActionDefStep
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/mfg-telemetryactiondefstep-metadata-api.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/mfg-telemetryactiondefstep-metadata-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7488cafde193ed7b999e945f59bd1869f7c58f5634fd997176e147ab7632b382
products:
  - Manufacturing
---

# TelemetryActionDefStep

Represents a step in the action for a telemetry signal definition.

## Parent Type

This type extends the Metadata metadata type and inherits its `fullName` field.

## File Suffix and Directory Location

TelemetryActionDefStep components have the suffix `.TelemetryActionDefStep` and are stored in the `TelemetryActionDefSteps` folder.

## Version

TelemetryActionDefStep components are available in API version 65.0 and later.

## Fields

### delayInSeconds

-   **Field Type**: int
-   **Description**: Indicates a delay (in seconds) before the step is executed.

### developerName

-   **Field Type**: string
-   **Description**: The developer’s internal name for the API.

    For example, if you create a record with `MyCustomRecord` name, you cannot create another record with that same name.


### groupName

-   **Field Type**: string
-   **Description**: Required. The name of the group that the telemetry action definition step belongs to. Steps in a group are shown together in an intake form.

### isProtected

-   **Field Type**: boolean
-   **Description**: An auto-generated value that doesn’t impact the behavior of the metadata type.
-   **Default value**: `false`

### masterLabel

-   **Field Type**: string
-   **Description**: Required. A user-friendly name for TelemetryActionDefStep, which is defined when the TelemetryActionDefStep is created.

### operationType

-   **Field Type**: TelemetryActnDefStepOpType (enumeration of type string)
-   **Description**: Required. Specifies the type of the operation that's performed in the telemetry action definition step.

    Values are:

    -   `Retrieve`
    -   `Submit`

### remoteEndPointUrl

-   **Field Type**: string
-   **Description**: The URL of the remote end point to which a request is shared to execute the telemetry action step.

### sequenceNumber

-   **Field Type**: int
-   **Description**: Required. The sequence number of a step in the action related to a telemetry definition.

### targetComponentPath

-   **Field Type**: string
-   **Description**: Required. The hierarchical path representing the target component in the telemetry system of a connected asset or vehicle where the action is targeted.

### telemetryActionDefinition

-   **Field Type**: string
-   **Description**: Required. The telemetry action definition related to the step.

## Declarative Metadata Sample Definition

The following is an example of a TelemetryActionDefStep component.


```xml
<?xml version="1.0" encoding="UTF-8"?>
<TelemetryActionDefStep xmlns="http://soap.sforce.com/2006/04/metadata">
    <delayInSeconds>0</delayInSeconds>
    <developerName>HoodStatusControl_HoodPositionStep</developerName>
    <groupName>BodyControlResponse</groupName>
    <isProtected>false</isProtected>
    <masterLabel>Hood Position Monitor</masterLabel>
    <operationType>Submit</operationType>
    <remoteEndPointUrl>https://api.sample-vehicle-management.com/hood</remoteEndPointUrl>
    <targetComponentPath>Vehicle.Body.Hood</targetComponentPath>
    <telemetryActionDefinition>HoodStatusControl</telemetryActionDefinition>
</TelemetryActionDefStep>
```

The following is an example `package.xml` that references the previous definition.


```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>TelemetryActionDefStep</name>
    </types>
    <version>65.0</version>
</Package>
```

