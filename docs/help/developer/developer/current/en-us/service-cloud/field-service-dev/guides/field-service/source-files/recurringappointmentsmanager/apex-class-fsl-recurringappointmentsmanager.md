---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5e4fad365aea8b783626e75b71ff9f7d3b1427a756edf85d2370581c141a0a2c
title: RecurringAppointmentsManager Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/field-service-dev/guides/field-service/source-files/recurringappointmentsmanager/apex-class-fsl-recurringappointmentsmanager.md
canonical_url: https://developer.salesforce.com/docs/service/field-service-dev/guide/apex-class-fsl-recurringappointmentsmanager.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2b62fe5a0850dc3ac424fbc00a4e998b393353d2e6158432d6d2cd8771f295b8
products:
  - Field Service
---

# RecurringAppointmentsManager Class

Represents the result of using the [`getRecurringAppointmentSlots`](#getrecurringappointmentsslots) method to return a pattern of appointments that recur weekly.

## Namespace

[FSL](https://developer.salesforce.com/docs/service/field-service-dev/apex-namespace-fsl.md)

## Usage

`RecurringAppointmentsManager` is an Apex class that takes the [`RecurringPattern`](https://developer.salesforce.com/docs/service/field-service-dev/recurringpattern/apex-class-fsl-recurringpattern.md#recurringpattern-class) class as a required parameter, and returns a list of [`RecurringSequence`](https://developer.salesforce.com/docs/service/field-service-dev/guide/apex-class-fsl-recurringsequence.html) appointments that recur weekly.

## RecurringAppointmentsManager Methods

`RecurringAppointmentsManager` includes the following static method.

### getRecurringAppointmentsSlots

Returns a list of [`RecurringSequence`](https://developer.salesforce.com/docs/service/field-service-dev/guide/apex-class-fsl-recurringsequence.html) appointments.

#### Signature

`static List getRecurringAppointmentsSlots`

#### Parameters

- _ServiceID_

  - : Type: Id

    Required. The ID of a service appointment that represents a recurring visit. This record defines the scheduling requirements and constraints for each appointment in the recurring visits sequence. All visits use the location, required resources, skill requirements, and other constraints that are associated with this service appointment.

- _PolicyID_

  - : Type: Id

    Required. The policy to be used to get the relevant work rules and objectives for the operation.

- _CalendarOperatingHoursId_

  - : Type: Id

    Required. The ID of the operating hours used to determine the structure of the slots returned by the API.

- _RecurringPattern_

  - : Type: RecurringPattern Class

    Required. This class instance is sent as a parameter that contains all the required details from the recurring pattern.

- _SchedulingOptionsCount_

  - : Type: Integer

    Required. Indicates how many sets of scheduling options the API returns. You can have between one and three sets of options for the recurring appointment. If you select three, but fewer than three sets of recurrence scheduling options are available, you receive however many options are found given your constraints.

    Note: As of API version 60.0, _SchedulingOptionsCount_ is hard coded to `3`.

#### Return Value

Type: [List ](https://developer.salesforce.com/docs/atlas.en-us.244.0.apexcode.meta/apexcode/apex_methods_system_list.htm#apex_methods_system_list)`RecurringSequence`

#### Usage

This method returns a list of recurring appointments to repeat weekly.

This method only returns a list of potential scheduling options in the [`RecurringSequence`](https://developer.salesforce.com/docs/service/field-service-dev/guide/apex-class-fsl-recurringsequence.html) class and doesn’t schedule the recurring appointments. Similar to the `getSlots` method for [AppointmentBookingService](https://developer.salesforce.com/docs/service/field-service-dev/appointmentbookingservice/apex-class-fsl-appointmentbookingservice.md#appointmentbookingservice-class) , you use the response from `getRecurringAppointmentsSlots` to create a list of records to insert, and then schedule the appointments.

The time constraint fields on ServiceAppointment that you pass into the API are used for all appointments within the recurrence and determine the availability of scheduling options. Ensure that there’s a significant difference between `EarliestStartTime` and `DueDate` fields. For example, if you must schedule six appointments, and your customer only has visiting hours on Monday, you need six weeks to schedule all visits. Therefore, make sure you set `EarliestStartTime` and `DueDate` to at least six weeks apart. Don’t set other time constraint fields on the appointment that are more restrictive, such as **ArrivalWindowStartTime** and `ArrivalWindowEndTime`, which can further limit scheduling options.

If you need service to occur within a given time frame, for example 8 AM to 10 AM on a Monday, set the `DaysOfWeek` to Monday. Then, set the time frame using the visiting hours record that has operating hours time slots during your required time frame.

See the [ServiceAppointment](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_serviceappointment.htm) object reference for more information on time constraint fields.

#### Example 1: Using an Execution Script

The following code sample creates an instance of the [`RecurringPattern`](https://developer.salesforce.com/docs/service/field-service-dev/recurringpattern/apex-class-fsl-recurringpattern.md#recurringpattern-class) class. Then, it sets the properties for that recurring pattern. In this case, the code creates a recurring pattern that excludes weekends, and considers that the customer isn’t available on Tuesdays, needs two visits per week, and requires six total visits. It requests that the API return three scheduling options.

```apex
//Fill the pattern object
FSL.RecurringPattern pattern = new FSL.RecurringPattern();
pattern.DaysOfWeek = new Set<FSL.RecurringPattern.DaysOfWeek>{FSL.RecurringPattern.DaysOfWeek.Monday, FSL.RecurringPattern.DaysOfWeek.Wednesday, FSL.RecurringPattern.DaysOfWeek.Thursday, FSL.RecurringPattern.DaysOfWeek.Friday};
pattern.FrequencyType = FSL.RecurringPattern.FrequencyType.WEEKLY;
pattern.Frequency = 2;
pattern.NumberOfVisits = 6;

Integer schedulingOptionsCount = 3;
Id policyID = 'a1Lx00000004CUXEA2';
Id serviceId = '08px000000NzmOeAAJ';
Id operatingHoursId = '0OHx0000000D3ETGA0';

//Call the API
FSL.RecurringAppointmentSlots result = FSL.RecurringAppointmentsManager.getRecurringAppointmentsSlots(serviceId , policyID, operatingHoursId, schedulingOptionsCount, pattern);

//Handle the response of the API (example only)
for (Integer i=1 ; i<= result.recurringSequences.size() ; i++){
    System.debug('Sequence number: ' + i);
    System.debug('participatingResources details: /n' + result);
    System.debug('visitSchedulingOptions details: /n' + result);
    System.debug('averageObjectivesGrades details: /n' + result);
    System.debug('sequenceScore details: /n' + result);
    System.debug('firstPatternOccurrence details: /n' + result);
}
```

#### Example 2: Using a Method

This code sample uses a method to create the same recurring pattern.

```apex
//Using a method (example):
public callRecurringVisitsAPI(Id serviceID, Id policyID, Id calendarOperatingHoursId, Integer SchedulingOptionsCount) {

//Fill the pattern object
RecurringPattern pattern = new FSL.RecurringPattern();
pattern.DaysOfWeek = new Set<RecurringPattern.DaysOfWeek>{RecurringPattern.DaysOfWeek.Monday, RecurringPattern.DaysOfWeek.Wednesday, RecurringPattern.DaysOfWeek.Thursday, RecurringPattern.DaysOfWeek.Friday};

pattern.FrequencyType = RecurringPattern.FrequencyType.WEEKLY;
pattern.Frequency = 2;
pattern.NumberOfVisits = 6;

//Call the API
FSL.RecurringAppointmentSlots result = RecurringAppointmentsManager.getRecurringAppointmentsSlots(serviceID, policyID, calendarOperatingHoursId, SchedulingOptionsCount, pattern);
}

}
```
