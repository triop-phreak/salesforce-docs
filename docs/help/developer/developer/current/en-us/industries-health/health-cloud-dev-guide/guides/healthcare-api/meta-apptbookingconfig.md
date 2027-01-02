---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4ab480370c86e3050fcfdfbb566400c080fb6b892d0bc7b011ce2771dd80e48e
title: ApptBookingConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/meta-apptbookingconfig.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/meta-apptbookingconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ceb32a39861877215d5eb0ff7b0dff5cb8d40a570342a4063224f065132fa60e
products:
  - Health
---

# ApptBookingConfig

Represents the settings used to schedule appointments with an external scheduling system.


{% include "../../../shared/partials/resource-disclaimers-apis.md" %}


## Parent Type

This type extends the

[Metadata](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/metadata.htm)

metadata type and inherits its `fullName` field.

## File Suffix and Directory Location

ApptBookingConfig components have the suffix `.apptBookingConfig` and are stored in the `apptBookingConfigs` folder.

## Version

ApptBookingConfig components are available in API version 69.0 and later.

## Fields

### apexClass

- **Field Type**: String
- **Description**: The Apex class used to schedule an appointment with an external scheduling system. If this field is empty, Health Cloud uses the default Apex class.

### assignedProviderRole

- **Field Type**: String
- **Description**: The role on an Account Contact Relation record that associates a patient person account with the assigned provider.

### attendanceDaysCount

- **Field Type**: Int
- **Description**: The number of days of appointment attendance history used when calculating attendance for a time slot.

### attendanceThresholdPct

- **Field Type**: Double
- **Description**: The percentage of attended appointments above which a time slot is highlighted in the scheduling console.

### bestTimeSlotsDefinition

- **Field Type**: String
- **Description**: The ID of the attendance prediction from Einstein Discovery.

### canCreateDuplicateRecord

- **Field Type**: Boolean
- **Description**: Required. Indicates whether Health Cloud creates a new record when two or more existing records contain duplicate data (`true`) or stops processing and creates a case to reconcile the duplicates (`false`).

### getSlotStatusTimeout

- **Field Type**: Int
- **Description**: The number of milliseconds before a request to retrieve time slot statuses from a scheduling system times out. Valid values are 0 through 60000.

### isActive

- **Field Type**: Boolean
- **Description**: Indicates whether the configuration is active (`true`) or not (`false`). The default value is `false`. Only one configuration can be active at a time. A save that makes a second configuration active fails.

### isSingleSourceSystem

- **Field Type**: Boolean
- **Description**: Indicates whether the configuration is associated with a single source system (`true`) or not (`false`). The default value is `false`.

### label

- **Field Type**: String
- **Description**: Required. The label for the appointment booking configuration.

### namedCredential

- **Field Type**: String
- **Description**: The named credential that the Apex class uses to connect to an external scheduling system.

### serviceApptRecordTypeName

- **Field Type**: String
- **Description**: The record type of the service appointment used for appointment scheduling.

## Declarative Metadata Sample Definition

The following is an example of an ApptBookingConfig component.



```xml
<?xml version="1.0" encoding="UTF-8"?>
<ApptBookingConfig xmlns="http://soap.sforce.com/2006/04/metadata">
    <fullName>ExternalScheduling</fullName>
    <label>External Scheduling</label>
    <canCreateDuplicateRecord>false</canCreateDuplicateRecord>
    <isActive>true</isActive>
    <namedCredential>Appointment_Management</namedCredential>
    <serviceApptRecordTypeName>Standard</serviceApptRecordTypeName>
</ApptBookingConfig>
```

The following is an example `package.xml` that references the previous definition.



```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>ExternalScheduling</members>
        <name>ApptBookingConfig</name>
    </types>
    <version>69.0</version>
</Package>
```
