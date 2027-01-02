---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e24b79d99822cbea63db6d9bf5f2d2660c8f4e3e4e42ca9dc828bf5da0aff5db
title: GradeSlotsService Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/field-service-dev/guides/field-service/source-files/gradeslotsservice/apex-class-fsl-gradeslotsservice.md
canonical_url: https://developer.salesforce.com/docs/service/field-service-dev/guide/apex-class-fsl-gradeslotsservice.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c6f9c61fcda34f3d454e8f4c8f453c71b37838301510235766f4c7181f5eace2
products:
  - Field Service
---

# GradeSlotsService Class

Represents the results shown in the Candidates quick action. Use the `GradeSlotsService` class to evaluate all possible slots where a given service appointment can be scheduled.

## Namespace

[FSL](https://developer.salesforce.com/docs/service/field-service-dev/apex-namespace-fsl.md)

## Usage

**note:** When scheduling a service appointment, the user scheduling the appointment must have one of four managed package permission sets: Field Service Admin, Field Service Dispatcher, Field Service Call Center, Field Service Self-Service. If you’re using platform events to schedule appointments, you must explicitly configure the user so that the user has the correct permissions. Without the proper configuration, the platform event runs as the Automated Process system user and doesn’t have the correct permissions to schedule an appointment. To learn more, see [Configure the User and Batch Size for Your Platform Event Trigger](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_trigger_config.htm).

## GradeSlotsService Constructors

The following are constructors for `GradeSlotsService`.

### GradeSlotsService(schedulingPolicyId, serviceAppointmentId)

Creates a new instance of the `GradeSlotsService` class using the specified scheduling policy ID and service appointment ID.

#### Signature

`public GradeSlotsService(Id schedulingPolicyId, Id serviceAppointmentId)`



#### Parameters

- _schedulingPolicyId_

    - : Type: [Id](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_id.htm#apex_methods_system_id)

      The record ID of the scheduling policy being used to schedule the service appointment.

- _serviceAppointmentId_

    - : Type: [Id](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_id.htm#apex_methods_system_id)

      The record ID of the service appointment being scheduled.

## GradeSlotsService Methods

`GradeSlotsService` includes the following static method.

### getGradedMatrix(i_ResultsInUserTimeZone)

Returns a matrix of resource IDs and graded time slots. The information is similar to that shown in the Candidates quick action.

#### Signature

`public FSL.AdvancedGapMatrix getGradedMatrix(Boolean i_ResultsInUserTimeZone)`



#### Parameters

- _i_ResultsInUserTimeZone_

    - : Type: [Boolean](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_boolean.htm#apex_methods_system_boolean)

      If `true`, all DateTimes are returned in the user’s time zone. If `false`, all DateTimes are returned in UTC.

#### Return Value

Type: [FSL.AdvancedGapMatrix](https://developer.salesforce.com/docs/service/field-service-dev/advancedgapmatrix/apex-class-fsl-advancedgapmatrix.md#advancedgapmatrix-class)

#### Usage

If Enhanced Scheduling and Optimization (ESO) is enabled, this method runs synchronously. If ESO isn’t enabled, this method can be called with only one service appointment at a time, and runs asynchronously. To examine results that the asynchronous method returns, use the streaming API and subscribe to MstCompletedChannel, the channel for the Field Service managed package.

#### Example

This example illustrates how to parse the results in the `FSL.AdvancedGapMatrix` to extract the service resource ID, start and end times, and grade of each slot.

```apex
// FSL.GradeSlotsService class
// The getGradedMatrix method returns a matrix of resource id's AND graded time slots

Id serviceAppointmentId = '08p1N000000qN4sQAE';
Id schedulingPolicyId=[SELECT Id FROM FSL__Scheduling_Policy__c WHERE Name='Customer First' LIMIT 1].Id;

// GENERATE the graded time slots for the service appointment
FSL.GradeSlotsService mySlotService = new FSL.GradeSlotsService(schedulingPolicyId,serviceAppointmentId);

// STORE the matrix of service resource id's and graded time slots
FSL.AdvancedGapMatrix myResultMatrix = mySlotService.getGradedMatrix(true);

Map<Id,FSL.ResourceScheduleData> mySRGradedTimeSlotMap = myResultMatrix.ResourceIDToScheduleData;
for (Id thisresourceid : mySRGradedTimeSlotMap.keySet()){
    for (FSL.SchedulingOption thisso : mySRGradedTimeSlotMap.get(thisresourceid).SchedulingOptions ) {
        system.debug('***** Resource Id' + thisresourceid);
        system.debug('***** Start - ' + thisso.Interval.Start);
        system.debug('***** Finish - ' + thisso.Interval.Finish);
        system.debug('****** Grade - ' + thisso.Grade);
    }
} 

```

