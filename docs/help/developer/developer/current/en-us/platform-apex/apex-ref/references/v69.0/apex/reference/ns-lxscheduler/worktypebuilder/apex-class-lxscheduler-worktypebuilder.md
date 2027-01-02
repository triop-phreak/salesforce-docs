---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9405648265c657075a2c7b8236c1132a200ce6e50f549c92fc087fa707832a67
title: WorkTypeBuilder Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-lxscheduler/worktypebuilder/apex-class-lxscheduler-worktypebuilder.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-lxscheduler-worktypebuilder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 79476987820444fc977aef635ad68c306b76e822ec99093f8ca5be3e7f0306d2
products:
  - Salesforce Platform
---

# WorkTypeBuilder Class

Contains methods to build an instance of the `lxscheduler.WorkType` class.

A Builder object is obtained by invoking one of the `WorkTypeBuilder` methods defined by the `WorkType` class.

## Namespace

[LxScheduler](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-lxscheduler.md)

-   **[WorkTypeBuilder Methods](#worktypebuilder-methods)**  


## WorkTypeBuilder Methods

The following are methods for `WorkTypeBuilder`.

-   **[build()](#build)**  


    Returns an instance of the `lxscheduler.WorkType` object.

-   **[setBlockTimeAfterAppointmentInMinutes(blockTimeAfterAppointmentInMinutes)](#setblocktimeafterappointmentinminutesblocktimeafterappointmentinminutes)**  


    Sets the time period, in minutes.

-   **[setBlockTimeBeforeAppointmentInMinutes(blockTimeBeforeAppointmentInMinutes)](#setblocktimebeforeappointmentinminutesblocktimebeforeappointmentinminutes)**  


    Sets the time period, in minutes.

-   **[setDurationInMinutes(durationInMinutes)](#setdurationinminutesdurationinminutes)**  


    Sets the event length.

-   **[setId(id)](#setidid)**  


    Sets the ID of the work type to the specified ID.

-   **[setOperatingHoursId(operatingHoursId)](#setoperatinghoursidoperatinghoursid)**  


    Sets the overlap of operating hours.

-   **[setSkillRequirements(skillRequirements)](#setskillrequirementsskillrequirements)**  


    Sets the skills that are required to complete a particular task for a work type.

-   **[setTimeFrameEndInMinutes(timeFrameEndInMinutes)](#settimeframeendinminutestimeframeendinminutes)**  


    Sets the end of the timeframe.

-   **[setTimeFrameStartInMinutes(timeFrameStartInMinutes)](#settimeframestartinminutestimeframestartinminutes)**  


    Sets the beginning of the timeframe.


### `build()`

Returns an instance of the `lxscheduler.WorkType` object.

#### Signature

`public lxscheduler.WorkType build()`



#### Return Value

Type: [lxscheduler.WorkType](https://developer.salesforce.com/docs/platform/apex-ref/references/worktype/apex-class-lxscheduler-worktype.md#worktype-class)

### `setBlockTimeAfterAppointmentInMinutes(blockTimeAfterAppointmentInMinutes)`

Sets the time period, in minutes.

#### Signature

`public lxscheduler.WorkTypeBuilder setBlockTimeAfterAppointmentInMinutes(Integer blockTimeAfterAppointmentInMinutes)`



#### Parameters

-   **_blockTimeAfterAppointmentInMinutes_**:

    Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

    The time period after the appointment is considered unavailable.


#### Return Value

Type: [lxscheduler.WorkTypeBuilder](#worktypebuilder-class)

### `setBlockTimeBeforeAppointmentInMinutes(blockTimeBeforeAppointmentInMinutes)`

Sets the time period, in minutes.

#### Signature

`public lxscheduler.WorkTypeBuilder setBlockTimeBeforeAppointmentInMinutes(Integer blockTimeBeforeAppointmentInMinutes)`



#### Parameters

-   **_blockTimeBeforeAppointmentInMinutes_**:

    Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

    The time period before the appointment is considered as unavailable.


#### Return Value

Type: [lxscheduler.WorkTypeBuilder](#worktypebuilder-class)

### `setDurationInMinutes(durationInMinutes)`

Sets the event length.

#### Signature

`public lxscheduler.WorkTypeBuilder setDurationInMinutes(Integer durationInMinutes)`



#### Parameters

-   **_durationInMinutes_**:

    Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

    Contains the event length, in minutes. Required if _id_ is not given.


#### Return Value

Type: [lxscheduler.WorkTypeBuilder](#worktypebuilder-class)

### `setId(id)`

Sets the ID of the work type to the specified ID.

#### Signature

`public lxscheduler.WorkTypeBuilder setId(String id)`



#### Parameters

-   **_id_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The ID of the work type. Required if you're using shifts or if _durationInMinutes_ is not given.


#### Return Value

Type: [lxscheduler.WorkTypeBuilder](#worktypebuilder-class)

### `setOperatingHoursId(operatingHoursId)`

Sets the overlap of operating hours.

#### Signature

`public lxscheduler.WorkTypeBuilder setOperatingHoursId(String operatingHoursId)`



#### Parameters

-   **_operatingHoursId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The overlap of all operating hours from the account, work type, service territory, and service territory member are considered while determining time slots.


#### Return Value

Type: [lxscheduler.WorkTypeBuilder](#worktypebuilder-class)

### `setSkillRequirements(skillRequirements)`

Sets the skills that are required to complete a particular task for a work type.

#### Signature

`public lxscheduler.WorkTypeBuilder setSkillRequirements(List<lxscheduler.SkillRequirement> skillRequirements)`



#### Parameters

-   **_skillRequirements_**:

    Type: List\<[lxscheduler.SkillRequirement](https://developer.salesforce.com/docs/platform/apex-ref/references/skillrequirement/apex-class-lxscheduler-skillrequirement.md#skillrequirement-class)\> This method takes input as an instance of the `lxscheduler.SkillRequirement` class. Build the instance of the input class using the `lxscheduler.SkillRequirementBuilder` class.


#### Return Value

Type: [lxscheduler.WorkTypeBuilder](#worktypebuilder-class)

### `setTimeFrameEndInMinutes(timeFrameEndInMinutes)`

Sets the end of the timeframe.

#### Signature

`public lxscheduler.WorkTypeBuilder setTimeFrameEndInMinutes(Integer timeFrameEndInMinutes)`



#### Parameters

-   **_timeFrameEndInMinutes_**:

    Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)


#### Return Value

Type: [lxscheduler.WorkTypeBuilder](#worktypebuilder-class)

### `setTimeFrameStartInMinutes(timeFrameStartInMinutes)`

Sets the beginning of the timeframe.

#### Signature

`public lxscheduler.WorkTypeBuilder setTimeFrameStartInMinutes(Integer timeFrameStartInMinutes)`



#### Parameters

-   **_timeFrameStartInMinutes_**:

    Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)


#### Return Value

Type: [lxscheduler.WorkTypeBuilder](#worktypebuilder-class)

