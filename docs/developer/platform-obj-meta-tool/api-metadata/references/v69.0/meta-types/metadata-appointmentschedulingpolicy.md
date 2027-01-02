---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a465c69bd959d19bca246a810e3179f2365450f2d612dce9fe9125ec6512dc4b
title: AppointmentSchedulingPolicy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-appointmentschedulingpolicy.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-appointmentschedulingpolicy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d8ada8e677e09662527b97c10ebe5ce2b8e20bf6d5866579c3f8f35e109b33ce
products:
  - Salesforce Platform
---

# AppointmentSchedulingPolicy

Represents a set of rules for scheduling appointments using Lightning Scheduler.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

AppointmentSchedulingPolicy components have the suffix `.policy` and are stored in the `appointmentSchedulingPolicies` folder.

## Version

Introduced in API version 47.0.

## Special Access Rules

You must have the ViewSetup and CustomizeApplication user permissions to access the AppointmentSchedulingPolicy type.

## Fields

### appointmentAssignmentPolicy

- **Type:** string
- **Required:** No
- **Introduced:** API version 53.0
- **Description:** The name of the appointment assignment policy.

### appointmentStartTimeInterval

- **Type:** string (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The proposed time interval in minutes between appointment start times. For example, if you set the interval to `15`, appointments can then begin at the top of the hour and at 15-minute intervals thereafter (10:00 AM, 10:15 AM, 10:30 AM, and so on).
- **Possible values:**
  - **5**
  - **10**
  - **15**
  - **20**
  - **30**
  - **45**
  - **60**
  - **90**
  - **120**
  - **150**
  - **180**
  - **240**
  - **300**
  - **360**
  - **420**
  - **480**

### extCalEventHandler

- **Type:** string
- **Required:** No
- **Introduced:** API version 50.0
- **Description:** Required. The API name of the custom Apex class that checks service resources’ external calendar events and returns the time slots where service resources are already booked.

### isExtlCalendarIntegEnabled

- **Type:** boolean
- **Required:** No

### isSvcTerritoryMemberShiftUsed

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 54.0
- **Description:** Required. Indicates whether to consider shifts of service territory members when determining the availability of service resources for appointments (`true`) or not (`false`).

### isSvcTerrOpHoursWithShiftsUsed

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 54.0
- **Description:** Required. Indicates whether to consider the intersection of shifts and service territory operating hours when determining the availability of service resources for appointments (`true`) or not (`false`).

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. The label for the appointment scheduling policy.

### shouldCheckExternalCalendar

- **Type:** boolean
- **Required:** Yes
- **Introduced:** API version 53.0
- **Description:** Required. Indicates whether to check the external calendar for resource availability (`true`) or not (`false`).

### shouldConsiderCalendarEvents

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether to consider events on the Salesforce calendar to determine the availability of service resources to be assigned to appointments (`true`) or not (`false`).

### shouldEnforceExcludedResource

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether this appointment scheduling policy prevents excluded service resources from being assigned to appointments (`true`) or not (`false`).

### shouldEnforceRequiredResource

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether this appointment scheduling policy allows only required service resources to be assigned to appointments (`true`) or not (`false`).

### shouldMatchSkill

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether this appointment scheduling policy allows only required service resources who have certain skills to be assigned to appointments (`true`) or not (`false`).

### shouldMatchSkillLevel

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether this appointment scheduling policy allows only required service resources who have certain skills and skill levels to be assigned to appointments (`true`) or not (`false`).

### shouldRespectVisitingHours

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether this appointment scheduling policy prevents users from scheduling appointments outside of an account’s visiting hours (`true`) or not (`false`).

### shouldUsePrimaryMembers

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether this appointment scheduling policy allows only service resources who are primary members of a service territory to be assigned to appointments (`true`) or not (`false`).

### shouldUseSecondaryMembers

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether this appointment scheduling policy allows service resources who are secondary members of a service territory to be assigned to appointments (`true`) or not (`false`).

## Declarative Metadata Sample Definition

The following is an example of an appointmentSchedulingPolicy component.

```
<?xml version="1.0" encoding="UTF-8"?>
<AppointmentSchedulingPolicy xmlns="http://soap.sforce.com/2006/04/metadata">
  <appointmentAssignmentPolicy>ResourceAssignmentRule1</appointmentAssignmentPolicy>
  <appointmentStartTimeInterval>15</appointmentStartTimeInterval>
  <masterLabel>Default Appointment Scheduling Policy</masterLabel>
  <shouldCheckExternalCalendar>true</shouldCheckExternalCalendar>
  <shouldConsiderCalendarEvents>true</shouldConsiderCalendarEvents>
  <shouldEnforceExcludedResource>true</shouldEnforceExcludedResource>
  <shouldEnforceRequiredResource>true</shouldEnforceRequiredResource>
  <shouldMatchSkill>true</shouldMatchSkill>
  <shouldMatchSkillLevel>false</shouldMatchSkillLevel>
  <shouldRespectVisitingHours>true</shouldRespectVisitingHours>
  <shouldUsePrimaryMembers>true</shouldUsePrimaryMembers>
  <shouldUseSecondaryMembers>true</shouldUseSecondaryMembers>
</AppointmentSchedulingPolicy>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
 <Package xmlns="http://soap.sforce.com/2006/04/metadata">
   <types>
     <members>sample</members>
     <name>AppointmentSchedulingPolicy</name>
   </types>
   <version>47.0</version>
 </Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

