---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 40a16e3f2857104304426431a66e1514150ae9b4ee236d28612aeb244c08fbe8
title: AppointmentSchedulingPolicy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-appointmentschedulingpolicy.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-appointmentschedulingpolicy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a75f45a25873ffc36c275696fb32ab192d55b909d761b87985e00a9da35ff239
products:
  - Salesforce Platform
---

# AppointmentSchedulingPolicy

Represents a set of rules for scheduling appointments using Salesforce Scheduler.

## Version

Introduced in API version 44.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### AppointmentStartTimeInterval

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The proposed time interval in minutes between appointment start times. For example, set the interval to 15. Appointments can then begin at the top of the hour and at 15-minute intervals thereafter (10:00 AM, 10:15 AM, 10:30 AM, and so on).
- **Possible values:**
  - **5** — 5
  - **10** — 10
  - **15** — 15
  - **20** — 20
  - **30** — 30
  - **45** — 45
  - **60** — 60
  - **90** — 90
  - **120** — 120
  - **150** — 150
  - **180** — 180
  - **240** — 240
  - **300** — 300
  - **360** — 360
  - **420** — 420
  - **480** — 480

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The API name of the AppointmentSchedulingPolicy object.

### ExtCalEventHandlerId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 50.0
- **Description:** The API name of the custom Apex class that checks service resources’ external calendar events and returns the time slots where service resources are already booked.

This is a relationship field.
- **Relationship name:** ExtCalEventHandler
- **Relationship type:** relationship
- **Refers to:** [ApexClass](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apexclass.html)

### IsOrgDefault

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether this scheduling policy is the default appointment scheduling policy for Lightning Scheduler appointments in this org.
- **Default value:** false

### IsSvcTerrOpHoursWithShiftsUsed

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 54.0
- **Description:** Indicates whether this scheduling policy considers the intersection of shifts and service territory operating hours when determining the availability of service resources for appointments (true). The default value is false.
- **Default value:** false

### IsSvcTerritoryMemberShiftUsed

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 54.0
- **Description:** Indicates whether this scheduling policy considers shifts of service territory members when determining the availability of service resources for appointments (true). The default value is false.
- **Default value:** false

### Language

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The language of the appointment scheduling policy.
- **Possible values:**
  - **Possible** — Possible
  - **da** — da
  - **de** — de
  - **en_US** — en_US
  - **es** — es
  - **es_MX** — es_MX — Mexican)
  - **fi** — fi
  - **fr** — fr
  - **it** — it
  - **ja** — ja
  - **ko** — ko
  - **nl_NL** — nl_NL
  - **no** — no
  - **pt_BR** — pt_BR — Brazilian)
  - **ru** — ru
  - **sv** — sv
  - **th** — th
  - **zh_CN** — zh_CN — Simplified)
  - **zh_TW** — zh_TW — Traditional)

### MasterLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The label for the appointment scheduling policy.

### ShouldConsiderCalendarEvents

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 46.0
- **Description:** Indicates whether this policy checks the Salesforce calendar for resource availability.

The default value is 'false'.
- **Default value:** false

### ShouldEnforceExcludedResource

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether this appointment scheduling policy prevents excluded service resources from being assigned to appointments.
- **Default value:** false

### ShouldEnforceRequiredResource

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether this appointment scheduling policy allows only required service resources to be assigned to appointments.
- **Default value:** false

### ShouldMatchSkill

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether this appointment scheduling policy allows only required service resources who have certain skills to be assigned to appointments.
- **Default value:** false

### ShouldMatchSkillLevel

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether this appointment scheduling policy allows only required service resources who have certain skills and skill levels to be assigned to appointments.
- **Default value:** false

### ShouldRespectVisitingHours

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether this appointment scheduling policy prevents users from scheduling appointments outside of an account’s visiting hours.
- **Default value:** false

### ShouldUsePrimaryMembers

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether this appointment scheduling policy allows only service resources who are primary members of a service territory to be assigned to appointments.
- **Default value:** false

### ShouldUseSecondaryMembers

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether this appointment scheduling policy allows service resources who are secondary members of a service territory to be assigned to appointments.
- **Default value:** false

