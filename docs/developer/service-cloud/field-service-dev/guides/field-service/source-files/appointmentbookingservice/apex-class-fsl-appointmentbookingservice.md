---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c0005d9071a4a6f2aa77f12ea15de84a28ab2b1eced88f3a1abdeb9128ee09e3
title: AppointmentBookingService Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/field-service-dev/guides/field-service/source-files/appointmentbookingservice/apex-class-fsl-appointmentbookingservice.md
canonical_url: https://developer.salesforce.com/docs/service/field-service-dev/guide/apex-class-fsl-appointmentbookingservice.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5309f6f4e911b861d16bc391f105409b63265ec2493e3a9046112ec5a7e0209d
products:
  - Field Service
---

# AppointmentBookingService Class

Represents the appointment booking scheduling process in field service. Appointment booking returns the available slots for a service appointment, while considering scheduling policies, work rules, and service objectives. For example, we can schedule an appointment tomorrow between 9 and 11 AM, or next Monday between 4 and 6 PM.

## Namespace

[FSL](https://developer.salesforce.com/docs/service/field-service-dev/apex-namespace-fsl.md)

## Usage

Before calling the `AppointmentBookingService` class, make sure that the parent work order and service appointment already exist.

**note:** When scheduling a service appointment, the user scheduling the appointment must have one of four managed package permission sets: Field Service Admin, Field Service Dispatcher, Field Service Call Center, Field Service Self-Service. If you’re using platform events to schedule appointments, you must explicitly configure the user so that the user has the correct permissions. Without the proper configuration, the platform event runs as the Automated Process system user and doesn’t have the correct permissions to schedule an appointment. To learn more, see [Configure the User and Batch Size for Your Platform Event Trigger](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_trigger_config.htm).

The time zone is typically based on the location of the customer requesting the service. As a best practice, use the time zone specified on the service territory’s operating hours.

If you want to return time slots ordered by grade or by date, use the `getSlots()` method that accepts a sort parameter; either `sortResultsBy` or `sortBy`.

When the `AppointmentBookingService` class is called, the _ExactAppointment_ value on the associated work type is ignored. If exact appointments are needed, set this value to `true` in the parameters. If you want to respect the _ExactAppointment_ of the work type, query it directly from the work type.

After receiving the slots, the developer can decide how to display, or manage, the slots. Typically, the slots are displayed to the customer, who selects a slot. After a slot is selected, the service appointment’s `ArrivalWindowStartTime` and `ArrivalWindowEndTime` fields are updated with the slot’s start and end times; for example:

```apex
FSL.AppointmentBookingSlot slot = slots[0];
sa.ArrivalWindowStartTime = slot.Interval.Start.addSeconds(tz.getOffset(slot.Interval.Start) / -1000);
sa.ArrivalWindowEndTime = slot.Interval.Finish.addSeconds(tz.getOffset(slot.Interval.Finish) / -1000);

update sa;
```

The `FSL.ScheduleService` method is then called so that the service appointment is scheduled correctly within the selected slot.

## AppointmentBookingService Methods

`AppointmentBookingService` includes the following static methods.

### getSlots(serviceID, policyId, operatingHoursId, tz, exactAppointment)

Returns a list of `FSL.AppointmentBookingSlot` records.

#### Signature

`public static List<FSL.AppointmentBookingSlot> getSlots(Id serviceID, Id policyId, Id operatingHoursId, System.TimeZone tz, Boolean exactAppointment)`



#### Parameters

- _serviceID_

    - : Type: [Id](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_id.htm#apex_methods_system_id)

      Required. The ID of the service appointment being scheduled.

- _policyId_

    - : Type: [Id](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_id.htm#apex_methods_system_id)

      Required. The ID of the scheduling policy being used.

- _operatingHoursId_

    - : Type: [Id](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_id.htm#apex_methods_system_id)

      Required. The ID of the operating hours record used to determine time slot intervals.

      Note: The _TimeZone_ on the operating hours record is ignored.

- _tz_

    - : Type: [System.TimeZone](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_timezone.htm#apex_methods_system_timezone)

      Required. The time zone in which the slots are returned. This time zone must be the time zone of the service territory in which the service appointment is performed. If any other timezone is used, the appointment booking slots are converted to the service territory time zone at run time.

- _exactAppointment_

    - : Type: [Boolean](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_boolean.htm#apex_methods_system_boolean)

      Required. Specifies whether the result uses exact appointments or an arrival window. When the `getSlots()` method is called, the _exactAppointment_ value on the work type is ignored.

#### Return Value

Type: [List](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_list.htm#apex_methods_system_list)\<[FSL.AppointmentBookingSlot](https://developer.salesforce.com/docs/service/field-service-dev/appointmentbookingslot/apex-class-fsl-appointmentbookingslot.md#appointmentbookingslot-class)>

#### Usage

This method returns a list of appointment booking time slots available for a given service appointment. Results are returned in the time zone sent in the original request.

Appointment windows depend on the _operatingHoursId_ value provided in the call. The _operatingHoursId_ represents various slots offered to the customer during appointment booking (for example, Mondays 9 to 11 AM, 11 AM to 1 PM, 1 to 3 PM; Tuesdays 9 to 11 AM, 12 to 4 PM; and so forth.)

This method only returns available slots and doesn’t schedule the service appointment. After the end user selects the desired slot, update the _ArrivalWindowStartTime_ and _ArrivalWindowEndTime_ properties on the service appointment and call the `FSL.ScheduleService` method.

To convert dateTime values to UTC before they’re updated in the database, perform a time zone conversion.

#### Example

This example calls the `AppointmentBookingService` class using the Customer First scheduling policy and the Gold Appointments Calendar operating hours as the desired appointment slots.

```apex
// FSL.AppointmentBookingService
// The getSlots method returns a list of AppointmentBookingSlot objects.

ServiceAppointment sa = [SELECT Id, EarliestStartTime, DueDate FROM ServiceAppointment 
                            WHERE Id='07r3F0000009dTSGEC'];
Id schedulingPolicyId = [SELECT Id FROM FSL__Scheduling_Policy__c 
                            WHERE Name='Customer first' LIMIT 1].Id;
Id operatingHoursId   = [SELECT id FROM OperatingHours 
                            WHERE name='Gold Appointments Calendar' LIMIT 1].Id;
Timezone tz = UserInfo.getTimeZone();

List<FSL.AppointmentBookingSlot> slots = FSL.AppointmentBookingService.GetSlots(sa.Id, schedulingPolicyId, operatingHoursId, tz, false);

System.debug('Returned ' + slots.size() + ' appointment slots');
for(integer i=0; i<slots.size(); i++){
    system.debug('Slot:'+i+' Start: '+slots[i].Interval.Start+' Finish:'+ slots[i].Interval.Finish+' Grade: '+slots[i].Grade);
}

```

Here’s an implementation suggestion for returning time slots in a different time zone. In this example, we’re returning the time slots in the Europe/Jersey time zone. The code doesn’t take daylight saving time into account, which can cause issues when daylight saving time begins or ends.

```apex
ServiceAppointment sa = [SELECT Id, EarliestStartTime, DueDate,serviceterritory.operatinghours.timezone FROM ServiceAppointment WHERE Id='08pTC0000000rCPYAY'];
 
Id schedulingPolicyId = [SELECT Id FROM FSLQA__Scheduling_Policy__c WHERE Id='a0cTC000000JDOB' LIMIT 1].Id;
 
Id operatingHoursId = [SELECT id FROM OperatingHours WHERE Id='0OHTC0000000c0U' LIMIT 1].Id;
 
Timezone tz = TimeZone.getTimeZone(sa.serviceterritory.operatinghours.timezone);//timezone of the territory of the Service Appointment
 
List<FSLQA.AppointmentBookingSlot> slots = FSLQA.AppointmentBookingService.GetSlots(sa.Id, schedulingPolicyId, operatingHoursId, tz, false);
 
Timezone JerseyTZ = TimeZone.getTimeZone('Europe/Jersey');//desired output timezone
 
for(integer i=0; i<slots.size(); i++){
//Remove the time offset of the current timezone.
    slots[i].Interval.Start = slots[i].Interval.Start.addSeconds(tz.getOffset(slots[i].Interval.Start) / -1000);
    slots[i].Interval.Finish = slots[i].Interval.Finish.addSeconds(tz.getOffset(slots[i].Interval.Finish) / -1000);
//Add the time offset of the new timezone.
    slots[i].Interval.Start = slots[i].Interval.Start.addSeconds(JerseyTZ.getOffset(slots[i].Interval.Start) / 1000);
    slots[i].Interval.Finish = slots[i].Interval.Finish.addSeconds(JerseyTZ.getOffset(slots[i].Interval.Finish) / 1000);
}
```

### getSlots(serviceID, policyId, calendar, tz, exactAppointment)

Returns a list of `FSL.AppointmentBookingSlot` records.

#### Signature

`public static List<FSL.AppointmentBookingSlot> getSlots(Id serviceID, Id policyId, OperatingHours calendar, System.TimeZone tz, Boolean exactAppointment)`



#### Parameters

- _serviceID_

    - : Type: [Id](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_id.htm#apex_methods_system_id)

      Required. The ID of the service appointment being scheduled.

- _policyId_

    - : Type: [Id](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_id.htm#apex_methods_system_id)

      Required. The ID of the scheduling policy being used.

- _calendar_

    - : Type: [OperatingHours](https://developer.salesforce.com/docs/atlas.en-us.field_service_dev.meta/field_service_dev/sforce_api_objects_operatinghours.htm) object

      Required. The _calendar_ is used to determine time slot intervals.

      Note: The _TimeZone_ on the operating hours record is ignored.

- _tz_

    - : Type: [System.TimeZone](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_timezone.htm#apex_methods_system_timezone)

      Required. The time zone in which the slots are returned. This time zone must be the time zone of the service territory in which the service appointment is performed. If any other timezone is used, the appointment booking slots are converted to the service territory time zone at run time..

- _exactAppointment_

    - : Type: [Boolean](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_boolean.htm#apex_methods_system_boolean)

      Required. Specifies whether the result uses exact appointments or an arrival window. When the `getSlots()` method is called, the _exactAppointment_ value on the work type is ignored.

#### Return Value

Type: [List](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_list.htm#apex_methods_system_list)\<[FSL.AppointmentBookingSlot](https://developer.salesforce.com/docs/service/field-service-dev/appointmentbookingslot/apex-class-fsl-appointmentbookingslot.md#appointmentbookingslot-class)>

#### Usage

This method returns a list of appointment booking time slots for a given service appointment. Results are returned in the time zone sent in the original request. The appointment windows (9–11, 11–1, 1–3, and so on) depend on slots returned in a subquery of the OperatingHours object.

This method only returns available slots and does not schedule the service appointment. Update the _ArrivalWindowStartTime_ and _ArrivalWindowEndTime_ properties on the service appointment and call the `FSL.ScheduleService` method.

Perform a time zone conversion to convert dateTime values to UTC before they are updated in the database.

#### Example

This example shows the use of a subquery to retrieve time slots from _calendar_, an OperatingHours object.

```apex
// FSL.AppointmentBookingService
// The getSlots method returns a list of AppointmentBookingSlot objects.

ServiceAppointment sa = [SELECT Id, EarliestStartTime, DueDate FROM ServiceAppointment 
                            WHERE Id='08p4F0000008sRMQAY'];
Id schedulingPolicyId = [SELECT Id FROM FSL__Scheduling_Policy__c 
                            WHERE Name='Customer First' LIMIT 1].Id;
operatinghours oh = new operatinghours();
oh = [SELECT id, (SELECT EndTime, StartTime, Type, DayOfWeek FROM TimeSlots) FROM OperatingHours 
         WHERE name='AB Slot: 2 Hour Slots' LIMIT 1];
Timezone tz = UserInfo.getTimeZone();

List<FSL.AppointmentBookingSlot> slots = FSL.AppointmentBookingService.GetSlots(sa.Id, schedulingPolicyId, oh, tz, false);

System.debug('Returned ' + slots.size() + ' appointment slots');
for(integer i=0; i<slots.size(); i++){
    system.debug('Slot:'+i+' Start: '+slots[i].Interval.Start+' Finish:'+ slots[i].Interval.Finish+' Grade: '+slots[i].Grade);
}
```

### getSlots(serviceID, policyId, calendar, tz, sortResults, exactAppointment)

Returns a sorted list of `FSL.AppointmentBookingSlot` records.

#### Signature

`public static List<FSL.AppointmentBookingSlot> getSlots(Id serviceID, Id policyId, OperatingHours calendar, System.TimeZone tz, FSL.AppointmentBookingService.SortResultsBy sortResults, Boolean exactAppointment)`



#### Parameters

- _serviceID_

    - : Type: [Id](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_id.htm#apex_methods_system_id)

      Required. The ID of the service appointment being scheduled.

- _policyId_

    - : Type: [Id](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_id.htm#apex_methods_system_id)

      Required. The ID of the scheduling policy being used.

- _calendar_

    - : Type: [OperatingHours](https://developer.salesforce.com/docs/atlas.en-us.field_service_dev.meta/field_service_dev/sforce_api_objects_operatinghours.htm) object

      Required. The _calendar_ is used to determine time slot intervals.

      Note: The _TimeZone_ on the operating hours record is ignored.

- _tz_

    - : Type: [System.TimeZone](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_timezone.htm#apex_methods_system_timezone)

      Required. The time zone in which the slots are returned. This time zone must be the time zone of the service territory in which the service appointment is performed. If any other timezone is used, the appointment booking slots are converted to the service territory time zone at run time.

- _sortResults_

    - : Type: _FSL.AppointmentBookingService.SortResultsBy_ enumeration

      Required. Used to sort AppointmentBookingSlot results that are returned. Possible sort values are Grade, NoSort, and SlotDateTime.

- _exactAppointment_

    - : Type: [Boolean](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_boolean.htm#apex_methods_system_boolean)

      Required. Specifies whether the result uses exact appointments or an arrival window. When the `getSlots()` method is called, the _exactAppointment_ value on the work type is ignored.

#### Return Value

Type: [List](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_list.htm#apex_methods_system_list)\<[FSL.AppointmentBookingSlot](https://developer.salesforce.com/docs/service/field-service-dev/appointmentbookingslot/apex-class-fsl-appointmentbookingslot.md#appointmentbookingslot-class)>

#### Usage

This method returns a sorted list of appointment booking time slots for a given service appointment. Results are returned in the time zone sent in the original request. The appointment windows (9–11, 11–1, 1–3, and so on) depend on slots returned in a subquery of _calendar_, an OperatingHours object.

This method only returns available slots and doesn’t schedule the service appointment. Update the _ArrivalWindowStartTime_ and _ArrivalWindowEndTime_ properties on the service appointment and call the `FSL.ScheduleService` method.

Perform a time zone conversion to convert dateTime values to UTC before they are updated in the database.

#### Example

This example sorts the returned slots by grade. When using a signature that contains a _calendar_ parameter, use a subquery for time slots in the OperatingHours object.

```apex
// FSL.AppointmentBookingService
// The getSlots method returns a list of AppointmentBookingSlot objects.

ServiceAppointment sa = [SELECT Id, EarliestStartTime, DueDate FROM ServiceAppointment 
                            WHERE Id='08p4F0000008sRMQAY'];
Id schedulingPolicyId = [SELECT Id FROM FSL__Scheduling_Policy__c 
                            WHERE Name='Customer First' LIMIT 1].Id;
operatinghours oh = new operatinghours();
oh = [SELECT id, (SELECT EndTime, StartTime, Type, DayOfWeek FROM TimeSlots) FROM OperatingHours 
         WHERE name='AB Slot: 2 Hour Slots' LIMIT 1];
Timezone tz = UserInfo.getTimeZone();

FSL.AppointmentBookingService.SortResultsBy sortResults = FSL.AppointmentBookingService.SortResultsBy.Grade;
List<FSL.AppointmentBookingSlot> slots = FSL.AppointmentBookingService.GetSlots(sa.Id, schedulingPolicyId, oh, tz, sortResults, false);

System.debug('Returned ' + slots.size() + ' appointment slots');
for(integer i=0; i<slots.size(); i++){
    system.debug('Slot:'+i+' Start: '+slots[i].Interval.Start+' Finish:'+ slots[i].Interval.Finish+' Grade: '+slots[i].Grade);
}
```

### getSlots(serviceID, policyId, calendar, tz, sortBy, exactAppointment)

Returns a sorted list of `FSL.AppointmentBookingSlot` records.

#### Signature

`public static List<FSL.AppointmentBookingSlot> getSlots(Id serviceID, Id policyId, OperatingHours calendar, System.TimeZone tz, String sortBy, Boolean exactAppointment)`



#### Parameters

- _serviceID_

    - : Type: [Id](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_id.htm#apex_methods_system_id)

      Required. The ID of the service appointment being scheduled.

- _policyId_

    - : Type: [Id](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_id.htm#apex_methods_system_id)

      Required. The ID of the scheduling policy being used.

- _calendar_

    - : Type: [OperatingHours](https://developer.salesforce.com/docs/atlas.en-us.field_service_dev.meta/field_service_dev/sforce_api_objects_operatinghours.htm) object

      Required. The _calendar_ is used to determine time slot intervals.

      Note: The _TimeZone_ on the operating hours record is ignored.

- _tz_

    - : Type: [System.TimeZone](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_timezone.htm#apex_methods_system_timezone)

      Required. The time zone in which the slots are returned. This time zone must be the time zone of the service territory in which the service appointment is performed. If any other timezone is used, the appointment booking slots are converted to the service territory time zone at run time.

- _sortBy_

    - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

      Required. Used to sort AppointmentBookingSlot results. Acceptable values are SORT_BY_GRADE, SORT_BY_DATE, and SORT_BY_NO_SORT.

- _exactAppointment_

    - : Type: [Boolean](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_boolean.htm#apex_methods_system_boolean)

      Required. Specifies whether the result uses exact appointments or an arrival window. When the `getSlots()` method is called, the _exactAppointment_ value on the work type is ignored.

#### Return Value

Type: [List](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_list.htm#apex_methods_system_list)\<[FSL.AppointmentBookingSlot](https://developer.salesforce.com/docs/service/field-service-dev/appointmentbookingslot/apex-class-fsl-appointmentbookingslot.md#appointmentbookingslot-class)>

#### Usage

This method returns a sorted list of appointment booking time slots for a given service appointment. Results are returned in the time zone sent in the original request. The appointment windows (9–11, 11–1, 1–3, and so on) depend on slots returned in a subquery of _calendar_, an OperatingHours object.

This method only returns available slots and doesn’t schedule the service appointment. Update the _ArrivalWindowStartTime_ and _ArrivalWindowEndTime_ properties on the service appointment and call the `FSL.ScheduleService` method.

Perform a time zone conversion to convert dateTime values to UTC before they are updated in the database.

### getABSlots(serviceID, policyId, calendar, tz, sortBy, exactAppointment)

Returns a list of `FSL.AppointmentBookingSlot` records that respect complex work dependencies for a chain of service appointments.

#### Signature

`public static FSL.ABSlotsResponse getABSlots(Id serviceID, Id policyId, OperatingHours calendar, System.TimeZone tz, String sortBy, Boolean exactAppointment)`



#### Parameters

- _serviceID_

    - : Type: [Id](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_id.htm#apex_methods_system_id)

      Required. The ID of the service appointment being scheduled.

- _policyId_

    - : Type: [Id](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_id.htm#apex_methods_system_id)

      Required. The ID of the scheduling policy being used.

- _calendar_

    - : Type: [OperatingHours](https://developer.salesforce.com/docs/atlas.en-us.field_service_dev.meta/field_service_dev/sforce_api_objects_operatinghours.htm) object and related [TimeSlot](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_timeslot.htm) object

      Required. The _calendar_ is used to determine time slot intervals.

      Note: The _TimeZone_ on the operating hours record is ignored.

- _tz_

    - : Type: [System.TimeZone](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_timezone.htm#apex_methods_system_timezone)

      Required. The time zone in which the slots are returned. This time zone must be the time zone of the service territory in which the service appointment is performed. If any other timezone is used, the appointment booking slots are converted to the service territory time zone at run time.

- _sortBy_

    - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

      Required. Used to sort the results. Acceptable values are SORT_BY_GRADE, SORT_BY_DATE, and SORT_BY_NO_SORT.

- _exactAppointment_

    - : Type: [Boolean](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_boolean.htm#apex_methods_system_boolean)

      Required. Specifies whether the result uses exact appointments or an arrival window. When this method is called, the _exactAppointment_ value on the work type is ignored.

#### Return Value

Type: FSL.ABSlotsResponse

#### Usage

This method is used to retrieve appointment booking slots for a complex work chain of two appointments. This method respects the complex work setting **Use all-or-none scheduling for related appointments**.

The appointment booking slots returned by this method are for the service appointment that was sent to the API.

If Enhanced Scheduling and Optimization (ESO) is enabled:

-   The method runs synchronously.
-   The method always uses the ESO behavior, which is all-or-none for related appointments scheduling of complex work.
-   The method is valid for a chain of up to five to appointments.

If ESO isn’t enabled, this method is asynchronous. To examine results that the asynchronous method returns, use the streaming API and subscribe to MstCompletedChannel, the channel for the Field Service managed package.

This method only returns available slots and doesn’t schedule the service appointment. Update the _ArrivalWindowStartTime_ and _ArrivalWindowEndTime_ properties on the service appointment and call the `scheduleExtended` method of the FSLScheduleService class.

Perform a time zone conversion to convert dateTime values to UTC before they’re updated in the database.

#### Example

This code example retrieves data related to a specific service appointment, including details about the appointment, scheduling policy, and operating hours. It then uses this data to fetch available appointment slots based on the user's timezone and logs the details of these slots for debugging purposes.

```nolang
// Retrieve a specific ServiceAppointment record by its ID
ServiceAppointment sa = [
    SELECT Id, EarliestStartTime, DueDate
    FROM ServiceAppointment
    WHERE Id='08p4F0000008sRMQAY'
];

// Retrieve the ID of a Scheduling Policy by its name
Id schedulingPolicyId = [
    SELECT Id
    FROM FSL__Scheduling_Policy__c
    WHERE Name='Customer First'
    LIMIT 1
].Id;

// Retrieve Operating Hours and its related Time Slots by name
OperatingHours oh = [
    SELECT Id,(SELECT EndTime, StartTime, Type, DayOfWeek, FSL__Designated_Work_Boolean_Fields__c
    FROM TimeSlots)
    FROM OperatingHours
    WHERE Name='AB Slot: 2 Hour Slots'
    LIMIT 1
];

// Retrieve the current user's timezone
TimeZone tz = UserInfo.getTimeZone();

// Call a method to get available appointment slots
FSL.ABSlotsResponse ABSlotsResponse = FSL.AppointmentBookingService.getABSlots(sa.Id, schedulingPolicyId, oh, tz, 'SORT_BY_DATE', false);

// Debug statement to log the number of returned slots
List<FSL.AppointmentBookingSlot> slots = ABSlotsResponse.Slots;
    System.debug('Returned ' + slots.size() + ' appointment slots');

// Loop through each slot and log its details
for (integer i = 0; i < slots.size(); i++) {
    System.debug('Slot:' + i + ' Start: ' + slots[i].Interval.Start + ' Finish: ' + slots[i].Interval.Finish + ' Grade: ' + slots[i].Grade);
}
```

**See Also**  


-   [Example: Subscribe to and Replay Events Using a Visualforce Page](https://developer.salesforce.com/docs/atlas.en-us.api_streaming.meta/api_streaming/code_sample_generic_vfp_intro.htm)

