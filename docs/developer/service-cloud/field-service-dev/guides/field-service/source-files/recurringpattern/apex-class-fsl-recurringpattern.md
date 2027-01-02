---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1fc2abc6fdc780880cd16adb3f909f7610aa9b4e2c46ca2ac2f71f27c55a14bd
title: RecurringPattern Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/field-service-dev/guides/field-service/source-files/recurringpattern/apex-class-fsl-recurringpattern.md
canonical_url: https://developer.salesforce.com/docs/service/field-service-dev/guide/apex-class-fsl-recurringpattern.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c1128bc1fb7da66e0f2f4400d82d126e921386b08a50df10c96089ed6c3d8673
products:
  - Field Service
---

# RecurringPattern Class

Represents a global sharing class that is a required parameter for [`RecurringAppointmentsManager`](https://developer.salesforce.com/docs/service/field-service-dev/recurringappointmentsmanager/apex-class-fsl-recurringappointmentsmanager.md#recurringappointmentsmanager-class) to return a pattern of appointments that recur weekly.

## Namespace

[FSL](https://developer.salesforce.com/docs/service/field-service-dev/apex-namespace-fsl.md)

## Usage

`RecurringPattern`is a global sharing class that is a required parameter for [`RecurringAppointmentsManager`](https://developer.salesforce.com/docs/service/field-service-dev/recurringappointmentsmanager/apex-class-fsl-recurringappointmentsmanager.md#recurringappointmentsmanager-class). All properties must be complete to call the `RecurringAppointmentsManager` API.

## Example

This example shows code for `RecurringPattern` and its properties.

```nolang
global class RecurringPattern {
    global enum DaysOfWeek {Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday}
    global enum FrequencyType {DAILY, WEEKLY, MONTHLY}
    global Set<DaysOfWeek> DaysOfWeek { get; set; }
    global FrequencyType FrequencyType { get; set; }
    global Integer Frequency { get; set; }
    global Integer NumberOfVisits { get; set; }
}
```

## Recurring Pattern Properties

`RecurringPattern` contains the following properties.

### DaysOfWeek

The list of the days that can be used to book appointments, which can be derived from the visiting hours record associated with the service appointment..

#### Signature

`global Set<DaysOfWeek> DaysOfWeek { get; set; }`

`global enum<FSL.RecurringPattern> DaysOfWeek {Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday}`

#### Property Value

Type: [Set\<enum>](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_enum.htm)

#### Usage

You can set `DaysofWeek` manually. Alternately, you can derive the days the customer is available from the visiting hours record associated with the work order that is associated with the service appointment passed into the API.

Only one visit should be scheduled per day. For example, if you are scheduling a total of six visits and set `DaysOfWeek` to Monday and Wednesday, the API doesn’t provide a response with more than one visit scheduled for Monday and one visit scheduled for Wednesday.

### Frequency

The number of appointments to book inside the `FrequencyType` time frame provided.

#### Signature

`global Integer Frequency { get; set; }`

#### Property Value

Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm)

### FrequencyType

The frequency of recurring appointments. Currently, only weekly frequency is supported.

#### Signature

`global FrequencyType FrequencyType { get; set; }`

#### Property Value

Type: [Enum](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_enum.htm)

### NumberOfVisits

Total number of appointments to schedule.

#### Signature

`global Integer NumberOfVisits { get; set; }`

#### Property Value

Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm)

