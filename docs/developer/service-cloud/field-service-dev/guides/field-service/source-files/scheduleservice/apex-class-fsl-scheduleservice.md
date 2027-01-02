---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c8499f1a2912cb9be80c915497d09bc1a14bbe0c27a2920a7e514ee0a5c0ec30
title: ScheduleService Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/field-service-dev/guides/field-service/source-files/scheduleservice/apex-class-fsl-scheduleservice.md
canonical_url: https://developer.salesforce.com/docs/service/field-service-dev/guide/apex-class-fsl-scheduleservice.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f5280527b4581cc4e3993751d653eadb63c0a43a93b01ab5cdf9a2485e5a4db0
products:
  - Field Service
---

# ScheduleService Class

Represents the scheduling of a given service appointment in the best available slot based on the applied scheduling policy.

## Namespace

[FSL](https://developer.salesforce.com/docs/service/field-service-dev/apex-namespace-fsl.md)

## Usage

This class calls the scheduling engine and schedules the given service appointment in the highest-scoring available slot.

When using Enhanced Scheduling and Optimization, calling this API triggers a callout to the Enhanced Scheduling and Optimization service to retrieve results. When not using Enhanced Scheduling and Optimization, you can make a callout to obtain required travel times when:

- SLR or point-to-point predictive travel is the selected routing, and
- Results aren’t stored in the local cache

We recommend that you avoid performing any DML in the same Apex transaction before calling this API.

**note:** When scheduling a service appointment, the user scheduling the appointment must have one of four managed package permission sets: Field Service Admin, Field Service Dispatcher, Field Service Call Center, Field Service Self-Service. If you’re using platform events to schedule appointments, you must explicitly configure the user so that the user has the correct permissions. Without the proper configuration, the platform event runs as the Automated Process system user and doesn’t have the correct permissions to schedule an appointment. To learn more, see [Configure the User and Batch Size for Your Platform Event Trigger](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_trigger_config.htm).

## ScheduleService Methods

`ScheduleService` includes the following static methods.

### schedule(policy, serviceId)

Returns `FSL.ScheduleResult` with the result of the scheduling process.

#### Signature

`public static FSL.ScheduleResult schedule(Id policy, Id serviceId)`


#### Parameters

- _policy_

  - : Type: [Id](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_id.htm#apex_methods_system_id)

    The record ID of the scheduling policy being used to schedule the service appointment.

- _serviceId_

  - : Type: [Id](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_id.htm#apex_methods_system_id)

    The record ID of the service appointment being scheduled.

#### Return Value

Type: [`FSL.ScheduleResult`](https://developer.salesforce.com/docs/service/field-service-dev/scheduleresult/apex-class-fsl-scheduleresult.md#scheduleresult-class)

#### Usage

This method schedules the service appointment in the best available slot. If there are no available slots, the appointment isn’t scheduled. This method can be called with only one service appointment at a time. To schedule multiple service appointments, use an Apex batch class. Call this method in batches of one.

If you are using the `schedule` method with the appointment booking method, perform a time zone conversion. The results of appointment booking are returned in the time zone specified in the method signature. Convert these values back to UTC.

#### Example

```apex
// FSL.ScheduleService class
// The Schedule method returns a ScheduleResult result
FSL.ScheduleResult myResult = new FSL.ScheduleResult();

// static FSL.ScheduleResult Schedule(SCHEDULING_POLICY_ID, SERVICE_APPOINTMENT_ID)
myResult = FSL.ScheduleService.schedule(SCHEDULING_POLICY_ID,SERVICE_APPOINTMENT_ID);

System.debug(myResult);

```

Where `SCHEDULING_POLICY_ID` and `SERVICE_APPOINTMENT_ID` are variables.

### scheduleExtended(policy, serviceId)

Returns `List<FSL.ScheduleResult>` with the result of the scheduling process for appointments in a complex work chain.

#### Signature

`public static List<FSL.ScheduleResult> scheduleExtended(Id policy, Id serviceId)`

#### Parameters

- _policy_

  - : Type: [Id](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_id.htm#apex_methods_system_id)

    The record ID of the scheduling policy that’s used to schedule the service appointment.

- _serviceId_

  - : Type: [Id](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_id.htm#apex_methods_system_id)

    The record ID of a service appointment in a complex work chain of service appointments being scheduled.

#### Return Value

Type: [`List<FSL.ScheduleResult>`](https://developer.salesforce.com/docs/service/field-service-dev/scheduleresult/apex-class-fsl-scheduleresult.md#scheduleresult-class)

#### Usage

Use this method to schedule two service appointments in a complex work chain. This method respects the complex work setting **Use all-or-none scheduling for related appointments**. If there are no available slots, appointments in the complex work chain aren’t scheduled.

The `scheduleExtended` method is valid for a chain of two appointments; if the appointment in _serviceId_ has dependencies with more than one other appointment, scheduling results can be different than expected.

This method can be called with only one service appointment at a time, and runs asynchronously. To examine results that the asynchronous method returns, use the streaming API and subscribe to MstCompletedChannel, the channel for the Field Service managed package.

If Enhanced Scheduling and Optimization (ESO) is enabled:

- The method runs synchronously.
- The method always uses the ESO behavior, which is **all-or-none** for related appointments scheduling of complex work.
- The method is valid for a chain of up to five to appointments.

If you’re using the `scheduleExtended` method with the appointment booking method, perform a time zone conversion. The results of appointment booking are returned in the time zone specified in the method signature. Convert these values back to UTC.

**See Also**

- [Example: Subscribe to and Replay Events Using a Visualforce Page](https://developer.salesforce.com/docs/atlas.en-us.api_streaming.meta/api_streaming/code_sample_generic_vfp_intro.htm)

### getAppointmentInsights

Returns an [AppointmentInsightsResult](https://developer.salesforce.com/docs/service/field-service-dev/guide/apex-class-fsl-appointmentinsightsresult.html) class with details about why a service appointment can’t be scheduled on the Gantt, including blocking rules, blocked slots, and resource availability.

#### Signature

`public static FSL.AppointmentInsightsResult<FSL.AppointmentInsightsResult> getAppointmentInsights(Id policyId, Id serviceAppointmentId))`

#### Parameters

- _serviceAppointmentId_

  - : Type: [Id](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_id.htm)

    The ID of the appointment for which insights are being requested.

- _policyId_

  - : Type: [Id](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_id.htm)

    The ID of the policy under which the appointment is evaluated.

#### Return Value

Type: [`FSL.AppointmentInsightsResult`](https://developer.salesforce.com/docs/service/field-service-dev/guide/apex-class-fsl-appointmentinsightsresult.html)

#### Example

The following code sample uses the `getAppointmentInsights` method to return an `AppointmentInsightsResult` class that provides details about a specific service appointment that can’t be scheduled on the Gantt.

```apex

// FSL.ScheduleService class
// The getAppointmentInsights method returns a AppointmentInsightsResult result
FSL.AppointmentInsightsResult myresult = new FSL.AppointmentInsightsResult();

// static FSL.AppointmentInsightsResult
myresult = FSL.ScheduleService.getAppointmentInsights(Service Appointment ID,Scheduling Policy ID);

System.debug(myresult);
```

### scheduleHere(startDate, usedPolicyId, serviceAppointmentId, newResourceId)

Schedules a service appointment to a specific service resource at a designated time. To use this method, enable Enhanced Scheduling and Optimization. Otherwise, the method fails.

#### Signature

`global static List<FSL.ScheduleResult> scheduleHere(Datetime startDate, Id usedPolicyId, Id serviceAppointmentId, Id newResourceId)`


#### Parameters

- _startDate_

  - : Type: [Datetime](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_datetime.htm#apex_methods_system_datetime)

    The desired start date and time to schedule the service appointment. Use the getAppointmentCandidates results to select a time slot. The _startDate_ value must fall within the [getAppointmentCandidates](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/requests_ls_getappointmentcandidates.htm?d=afx) scheduling horizon. The default horizon is 10 days and can be configured up to 30 days.

- _usedPolicyId_

  - : Type: [Id](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_id.htm#apex_methods_system_id)

    The ID of the scheduling policy to use for scheduling rules and optimization.

- _serviceAppointmentId_

  - : Type: [Id](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_id.htm#apex_methods_system_id)

    The ID of the service appointment to schedule.

- _newResourceId_

  - : Type: [Id](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_id.htm#apex_methods_system_id)

    The ID of the service resource to assign to the service appointment.

#### Return Value

Type: [`List<FSL.ScheduleResult>`](https://developer.salesforce.com/docs/service/field-service-dev/scheduleresult/apex-class-fsl-scheduleresult.md#scheduleresult-class)

Returns a list of `ScheduleResult` objects containing the scheduled service appointment details, including the scheduled service appointment with updated start and end times, the assigned service resource, the grade or score of the scheduling option, and additional scheduling metadata.

#### Usage

Use this method after calling the [getAppointmentCandidates](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/requests_ls_getappointmentcandidates.htm?d=afx) method to schedule a service appointment to a specific candidate slot and resource.After the service appointment's start time is set, the end time is calculated based on the service duration and the service resource efficiency. To prevent scheduling conflicts, the method performs resource locking and collision detection.

The method handles dependent service appointments in a complex work chain. For service appointments that are part of a complex work chain, all dependent appointments in the chain are scheduled synchronously, and the method returns a `ScheduleResult` for each. To schedule a chain explicitly, see [scheduleExtended](#scheduleextendedpolicy-serviceid). If sliding and reshuffling is enabled, this method applies reshuffle logic during scheduling. A higher-priority incoming appointment can cause an existing appointment to be dropped. See [reshuffle](https://developer.salesforce.com/docs/service/field-service-dev/oaas/apex-class-fsl-oaas.md#reshuffleserviceid-policyid).

#### Example



```apex

Id serviceApptId = '08pxx000000001';
Id resourceId = '0Hnxx000000001';
Id policyId = '0Uyxx000000001';

Datetime startTime = Datetime.newInstance(2024, 12, 15, 9, 0, 0);

List<FSL.ScheduleResult> results = FSL.ScheduleService.scheduleHere(
    startTime,
    policyId,
    serviceApptId,
    resourceId
);

if (results != null && !results.isEmpty()) {
    FSL.ScheduleResult result = results[0];
    System.debug('Scheduled Service: ' + result.Service.Id);
    System.debug('Start: ' + result.Service.SchedStartTime);
    System.debug('End: ' + result.Service.SchedEndTime);
    System.debug('Resource: ' + result.Resource.Name);
    System.debug('Grade: ' + result.Grade);
}

```

**See Also**

- [Schedule Appointments from the Record Feed](https://help.salesforce.com/s/articleView?id=service.pfs_booking.htm&type=5)
- [Scheduling Policies](https://help.salesforce.com/s/articleView?id=service.pfs_scheduling.htm&type=5)
- [Enhanced Scheduling and Optimization](https://help.salesforce.com/s/articleView?id=service.pfs_customization.htm&type=5)
