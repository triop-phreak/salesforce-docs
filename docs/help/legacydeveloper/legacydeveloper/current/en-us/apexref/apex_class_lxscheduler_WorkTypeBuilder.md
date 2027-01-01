---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: a4a6bb194bd7d4f55a3ef862155a0b8482885af1f082d4edb73a0701d1faf4ae
title: WorkTypeBuilder Class
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_class_lxscheduler_WorkTypeBuilder.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_lxscheduler_WorkTypeBuilder.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 81c274ff48e2ef9048b00841d9737b4c1a9d82f5fa27ffa180d705d15b4dad9a
description: Contains methods to build an instance of the lxscheduler.WorkType class.Returns an instance of the lxscheduler.WorkType object.Sets the time period, in minutes.Sets the time period, in minutes.Sets the event length. Sets the ID of the work type to the specified ID. Sets the overlap of operating hours.Sets the skills that are required to complete a particular task for a work type. Sets the end of the timeframe.Sets the beginning of the timeframe.
---
# WorkTypeBuilder Class

Contains methods to build an instance of the lxscheduler.WorkType class.

A Builder object is obtained by invoking one of the WorkTypeBuilder methods defined by the WorkType class.

## Namespace

[LxScheduler](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_namespace_lxscheduler.htm "The LxScheduler namespace provides an interface and classes for integrating Salesforce Scheduler with external calendars.")

- **[WorkTypeBuilder Methods](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_lxscheduler_WorkTypeBuilder.htm#apex_lxscheduler_WorkTypeBuilder_methods)**

## WorkTypeBuilder Methods

The following are methods for WorkTypeBuilder.

- **[build()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_lxscheduler_WorkTypeBuilder.htm#apex_lxscheduler_WorkTypeBuilder_build)**  
    Returns an instance of the lxscheduler.WorkType object.
- **[setBlockTimeAfterAppointmentInMinutes(blockTimeAfterAppointmentInMinutes)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_lxscheduler_WorkTypeBuilder.htm#apex_lxscheduler_WorkTypeBuilder_setBlockTimeAfterAppointmentInMinutes)**  
    Sets the time period, in minutes.
- **[setBlockTimeBeforeAppointmentInMinutes(blockTimeBeforeAppointmentInMinutes)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_lxscheduler_WorkTypeBuilder.htm#apex_lxscheduler_WorkTypeBuilder_setBlockTimeBeforeAppointmentInMinutes)**  
    Sets the time period, in minutes.
- **[setDurationInMinutes(durationInMinutes)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_lxscheduler_WorkTypeBuilder.htm#apex_lxscheduler_WorkTypeBuilder_setDurationInMinutes)**  
    Sets the event length.
- **[setId(id)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_lxscheduler_WorkTypeBuilder.htm#apex_lxscheduler_WorkTypeBuilder_setId)**  
    Sets the ID of the work type to the specified ID.
- **[setOperatingHoursId(operatingHoursId)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_lxscheduler_WorkTypeBuilder.htm#apex_lxscheduler_WorkTypeBuilder_setOperatingHoursId)**  
    Sets the overlap of operating hours.
- **[setSkillRequirements(skillRequirements)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_lxscheduler_WorkTypeBuilder.htm#apex_lxscheduler_WorkTypeBuilder_setSkillRequirements)**  
    Sets the skills that are required to complete a particular task for a work type.
- **[setTimeFrameEndInMinutes(timeFrameEndInMinutes)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_lxscheduler_WorkTypeBuilder.htm#apex_lxscheduler_WorkTypeBuilder_setTimeFrameEndInMinutes)**  
    Sets the end of the timeframe.
- **[setTimeFrameStartInMinutes(timeFrameStartInMinutes)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_lxscheduler_WorkTypeBuilder.htm#apex_lxscheduler_WorkTypeBuilder_setTimeFrameStartInMinutes)**  
    Sets the beginning of the timeframe.

### build()

Returns an instance of the lxscheduler.WorkType object.

#### Signature

public lxscheduler.WorkType build()

#### Return Value

Type: [lxscheduler.WorkType](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_lxscheduler_WorkType.htm#apex_class_lxscheduler_WorkType "Contains information about the type of work to be performed.")

### setBlockTimeAfterAppointmentInMinutes(blockTimeAfterAppointmentInMinutes)

Sets the time period, in minutes.

#### Signature

public lxscheduler.WorkTypeBuilder setBlockTimeAfterAppointmentInMinutes(Integer blockTimeAfterAppointmentInMinutes)

#### Parameters

- **blockTimeAfterAppointmentInMinutes**:
    
    Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm#apex_methods_system_integer "Contains methods for the Integer primitive data type.")
    
    The time period after the appointment is considered unavailable.

#### Return Value

Type: [lxscheduler.WorkTypeBuilder](#apex_class_lxscheduler_WorkTypeBuilder "Contains methods to build an instance of the lxscheduler.WorkType class.")

### setBlockTimeBeforeAppointmentInMinutes(blockTimeBeforeAppointmentInMinutes)

Sets the time period, in minutes.

#### Signature

public lxscheduler.WorkTypeBuilder setBlockTimeBeforeAppointmentInMinutes(Integer blockTimeBeforeAppointmentInMinutes)

#### Parameters

- **blockTimeBeforeAppointmentInMinutes**:
    
    Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm#apex_methods_system_integer "Contains methods for the Integer primitive data type.")
    
    The time period before the appointment is considered as unavailable.

#### Return Value

Type: [lxscheduler.WorkTypeBuilder](#apex_class_lxscheduler_WorkTypeBuilder "Contains methods to build an instance of the lxscheduler.WorkType class.")

### setDurationInMinutes(durationInMinutes)

Sets the event length.

#### Signature

public lxscheduler.WorkTypeBuilder setDurationInMinutes(Integer durationInMinutes)

#### Parameters

- **durationInMinutes**:
    
    Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm#apex_methods_system_integer "Contains methods for the Integer primitive data type.")
    
    Contains the event length, in minutes. Required if id is not given.

#### Return Value

Type: [lxscheduler.WorkTypeBuilder](#apex_class_lxscheduler_WorkTypeBuilder "Contains methods to build an instance of the lxscheduler.WorkType class.")

### setId(id)

Sets the ID of the work type to the specified ID.

#### Signature

public lxscheduler.WorkTypeBuilder setId(String id)

#### Parameters

- **id**:
    
    Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")
    
    The ID of the work type. Required if you're using shifts or if durationInMinutes is not given.

#### Return Value

Type: [lxscheduler.WorkTypeBuilder](#apex_class_lxscheduler_WorkTypeBuilder "Contains methods to build an instance of the lxscheduler.WorkType class.")

### setOperatingHoursId(operatingHoursId)

Sets the overlap of operating hours.

#### Signature

public lxscheduler.WorkTypeBuilder setOperatingHoursId(String operatingHoursId)

#### Parameters

- **operatingHoursId**:
    
    Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")
    
    The overlap of all operating hours from the account, work type, service territory, and service territory member are considered while determining time slots.

#### Return Value

Type: [lxscheduler.WorkTypeBuilder](#apex_class_lxscheduler_WorkTypeBuilder "Contains methods to build an instance of the lxscheduler.WorkType class.")

### setSkillRequirements(skillRequirements)

Sets the skills that are required to complete a particular task for a work type.

#### Signature

public lxscheduler.WorkTypeBuilder setSkillRequirements(List<lxscheduler.SkillRequirement> skillRequirements)

#### Parameters

- **skillRequirements**:
    
    Type: List<[lxscheduler.SkillRequirement](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_lxscheduler_SkillRequirement.htm#apex_class_lxscheduler_SkillRequirement "Contains information about the set of skills that are required to complete a particular task for a work type.")\> This method takes input as an instance of the lxscheduler.SkillRequirement class. Build the instance of the input class using the lxscheduler.SkillRequirementBuilder class.

#### Return Value

Type: [lxscheduler.WorkTypeBuilder](#apex_class_lxscheduler_WorkTypeBuilder "Contains methods to build an instance of the lxscheduler.WorkType class.")

### setTimeFrameEndInMinutes(timeFrameEndInMinutes)

Sets the end of the timeframe.

#### Signature

public lxscheduler.WorkTypeBuilder setTimeFrameEndInMinutes(Integer timeFrameEndInMinutes)

#### Parameters

- **timeFrameEndInMinutes**:
    
    Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm#apex_methods_system_integer "Contains methods for the Integer primitive data type.")

#### Return Value

Type: [lxscheduler.WorkTypeBuilder](#apex_class_lxscheduler_WorkTypeBuilder "Contains methods to build an instance of the lxscheduler.WorkType class.")

### setTimeFrameStartInMinutes(timeFrameStartInMinutes)

Sets the beginning of the timeframe.

#### Signature

public lxscheduler.WorkTypeBuilder setTimeFrameStartInMinutes(Integer timeFrameStartInMinutes)

#### Parameters

- **timeFrameStartInMinutes**:
    
    Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm#apex_methods_system_integer "Contains methods for the Integer primitive data type.")

#### Return Value

Type: [lxscheduler.WorkTypeBuilder](#apex_class_lxscheduler_WorkTypeBuilder "Contains methods to build an instance of the lxscheduler.WorkType class.")