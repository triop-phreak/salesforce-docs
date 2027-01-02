---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4f7c4e7557cdf645bad1992baf83485248a25b11c95505c200f7c9b8061f84b4
title: OAAS Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/field-service-dev/guides/field-service/source-files/oaas/apex-class-fsl-oaas.md
canonical_url: https://developer.salesforce.com/docs/service/field-service-dev/guide/apex-class-fsl-oaas.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bd582774ca3759bffbd342768c05e886c9ee33b288ac923833d6bb63993875e1
products:
  - Field Service
---

# OAAS Class

Contains all the methods used in the available optimization services, such as global or in-day optimizations, reshuffle operations, and resource schedule optimizations.

## Namespace

[FSL](https://developer.salesforce.com/docs/service/field-service-dev/apex-namespace-fsl.md)

## Usage

If you call OAAS APIs, running asynchronously, from the following methods, you receive a `Database.executeBatch` exception error message.

- `start` batch Apex method
- `execute` batch Apex method
- `future` methods

The limitation doesn't apply if you're using Enhanced Scheduling and Optimization. See [Using Batch Apex](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_batch_interface.htm) & [Future Methods](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_invoking_future_methods.htm) in the _Apex Developer Guide_.

## OAAS Methods

`OAAS` includes the following methods.

### optimize(request)

Returns the optimization request ID of the global optimization process that was triggered. If the scheduling policy includes an in-day optimization Boolean that’s set to true, the request triggers an in-day optimization.

#### Signature

`public static Id optimize(FSL.OAASRequest request)`


#### Parameters

- _request_

  - : Type: [FSL.OAASRequest](https://developer.salesforce.com/docs/service/field-service-dev/oaasrequest/apex-class-fsl-oaasrequest.md#oaasrequest-class)

    The optimization request.

#### Return Value

Type: [Id](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_id.htm#apex_methods_system_id)

Record ID of the optimization request.

#### Example

This example creates an instance of the `OAASRequest` class that holds all the details of the optimization call being initiated. Next, the example calls the optimize method and passes in the request.

```apex
DateTime start=Datetime.now();
DateTime finish=Datetime.now().addDays(3);

LIST<Id> lstServiceTerritories = new List<Id>();
lstServiceTerritories.add('0Hh0b000000cIwsCAE');

FSL.OAASRequest oaasRequest = new FSL.OAASRequest();
oaasRequest.allTasksMode = true;
oaasRequest.filterFieldAPIName = null;
oaasRequest.start = start;
oaasRequest.finish = finish;
oaasRequest.includeServicesWithEmptyLocation = false;
oaasRequest.locations = lstServiceTerritories;
oaasRequest.schedulingPolicyID = 'a0N4E0000031HKkUAM';

FSL.OAAS oaas = new FSL.OAAS();
id optRequest = oaas.optimize(oaasRequest);

```

### reshuffle(serviceId, policyId)

Returns the optimization request ID of a reshuffle operation that has begun on a given service appointment.

#### Signature

`public static Id reshuffle(Id serviceId, Id policyId)`


#### Parameters

- _serviceId_

  - : Type: [Id](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_id.htm#apex_methods_system_id)

    The record ID of the service appointment that must be scheduled.

- _policyId_

  - : Type: [Id](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_id.htm#apex_methods_system_id)

    The record ID of the scheduling policy being used to schedule the service appointment.

#### Return Value

Type: [Id](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_id.htm#apex_methods_system_id)

Record ID of the optimization request.

#### Usage

The Reshuffle action is used when a high-priority service appointment must be scheduled within a full schedule. It runs a “mini-optimization” that attempts to reshuffle the schedule to accommodate the appointment.

To learn more about the Reshuffle action, see [Reschedule Service Appointments](https://help.salesforce.com/articleView?id=pfs_rescheduling.htm).

#### Example

```apex
FSL.OAAS oaas = new FSL.OAAS();
id optRequest = oaas.reshuffle('08p4E000000M21CQAS', 'a0N4E0000031HKkUAM');

```

### resourceDayOptimization(resourceId, policyId, horizon, includeAllTasks, includeOnlyResourceFutureSA, radius, candidateSasFields, unschedulableServicesField, maxOptRuntime)

Returns the optimization request ID with the details of the optimization call. This method runs resource schedule optimization—the optimization of a single service resource’s schedule—using the parameters provided.

#### Signature

`public static Id resourceDayOptimization(Id resourceId, Id policyId, FSL.TimeInterval horizon, Boolean includeAllTasks, Boolean includeOnlyResourceFutureSA, Decimal radius, String candidateSasFields, String unschedulableServicesField, Decimal maxOptRuntime)`


#### Parameters

- _resourceId_

  - : Type: [Id](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_id.htm#apex_methods_system_id)

    The record ID of the service resource whose schedule is being optimized.

- _policyId_

  - : Type: [Id](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_id.htm#apex_methods_system_id)

    The record ID of the scheduling policy being used to schedule the service appointment.

- _horizon_

  - : Type: [FSL.TimeInterval](https://developer.salesforce.com/docs/service/field-service-dev/timeinterval/apex-class-fsl-timeinterval.md#timeinterval-class)

    The time frame used to run resource schedule optimization.

- _includeAllTasks_

  - : Type: [Boolean](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_boolean.htm#apex_methods_system_boolean)

    If `true`, all relevant service appointments within the time frame are considered during optimization. If `false`, only unscheduled service appointments are considered, and all scheduled service appointments are pinned (unmovable).

- _includeOnlyResourceFutureSA_

  - : Type: [Boolean](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_boolean.htm#apex_methods_system_boolean)

    If `true`, only service appointments that are already assigned to the service resource are considered during optimization. If `false`, service appointments assigned to other service resources are also considered.

- _radius_

  - : Type: [Decimal](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_decimal.htm#apex_methods_system_decimal)

    The suggested distance between required service appointments and adjacent appointments. Required appointments are defined by the `unschedulableServicesField` parameter. Resource schedule optimization tries to group service appointments so that their distance from a required appointment is less than this radius. Appointments that are further from a required appointment can still be scheduled, but are deprioritized. If `null`, the data is not filtered based on the radius.

- _candidateSasFields_

  - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

    Boolean service appointment field that indicates which appointments are candidates to be scheduled.

- _unschedulableServicesField_

  - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

    Boolean service appointment field that indicates whether a service appointment is required (pinned), meaning it must remain on the schedule during resource schedule optimization.

- _maxOptRuntime_

  - : Type: [Decimal](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_decimal.htm#apex_methods_system_decimal)

    Total time in seconds during which the optimization results must be returned. This parameter only enforces the optimization time, and doesn't include optimization queue or Apex job queue times. If `null`, the default value of 30 seconds is used.

#### Usage

To learn more about resource schedule optimization, see [Optimize a Single Resource’s Schedule](https://help.salesforce.com/articleView?id=pfs_resource_optimization_user.htm).

#### Return Value

Type: [Id](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_id.htm#apex_methods_system_id)

Record ID of the optimization request.

### resourceDayOptimization(resourceId, policyId, horizon, includeAllTasks, includeOnlyResourceFutureSA, radius, candidateSasFields, unschedulableServicesField, maxOptRuntime, nowTimeOnSchedule)

Returns the optimization request ID with the details of the optimization call. This method runs resource schedule optimization—the optimization of a single service resource’s schedule—using the parameters provided.

#### Signature

`public static Id resourceDayOptimization(Id resourceId, Id policyId, FSL.TimeInterval horizon, Boolean includeAllTasks, Boolean includeOnlyResourceFutureSA, Decimal radius, String candidateSasFields, String unschedulableServicesField, Decimal maxOptRuntime, Datetime nowTimeOnSchedule)`


#### Parameters

- _resourceId_

  - : Type: [Id](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_id.htm#apex_methods_system_id)

    The record ID of the service resource whose schedule is being optimized.

- _policyId_

  - : Type: [Id](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_id.htm#apex_methods_system_id)

    The record ID of the scheduling policy being used to schedule the service appointment.

- _horizon_

  - : Type: [FSL.TimeInterval](https://developer.salesforce.com/docs/service/field-service-dev/timeinterval/apex-class-fsl-timeinterval.md#timeinterval-class)

    The time frame used to run resource schedule optimization.

- _includeAllTasks_

  - : Type: [Boolean](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_boolean.htm#apex_methods_system_boolean)

    If `true`, all relevant service appointments within the time frame are considered during optimization. If `false`, only unscheduled service appointments are considered, and all scheduled service appointments are pinned (unmovable).

- _includeOnlyResourceFutureSA_

  - : Type: [Boolean](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_boolean.htm#apex_methods_system_boolean)

    If `true`, only service appointments that are already assigned to the service resource are considered during optimization. If `false`, service appointments assigned to other service resources are also considered.

- _radius_

  - : Type: [Decimal](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_decimal.htm#apex_methods_system_decimal)

    The suggested distance between required service appointments and adjacent appointments. Required appointments are defined by the `unschedulableServicesField` and `nowTimeOnSchedule` parameters. Resource schedule optimization tries to group service appointments so that their distance from a required appointment is less than this radius. Appointments that are further from a required appointment can still be scheduled, but are deprioritized. If `null`, the data is not filtered based on the radius.

- _candidateSasFields_

  - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

    Boolean service appointment field that indicates which appointments are candidates to be scheduled.

- _unschedulableServicesField_

  - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

    Boolean service appointment field that indicates whether a service appointment is required (pinned), meaning it must remain on the schedule during resource schedule optimization.

- _maxOptRuntime_

  - : Type: [Decimal](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_decimal.htm#apex_methods_system_decimal)

    Total time in seconds during which the optimization results must be returned. This parameter only enforces the optimization time, and doesn't include optimization queue or Apex job queue times. If `null`, the default value of 30 seconds is used.

- _nowTimeOnSchedule_

  - : Type: [Datetime](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_datetime.htm#apex_methods_system_datetime)

    An appointment whose scheduled start time is earlier than this time is considered required and isn’t updated during resource schedule optimization. Because resource schedule optimization is asynchronous, this parameter indicates when optimization was initiated. For example, if `nowTimeOnSchedule` is set to April 17, 2018, 10:30, appointments with an earlier scheduled start time are considered required and excluded from resource schedule optimization.

#### Return Value

Type: [Id](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_id.htm#apex_methods_system_id)

Record ID of the optimization request.

#### Usage

To learn more about resource schedule optimization, see [Optimize a Single Resource’s Schedule](https://help.salesforce.com/articleView?id=pfs_resource_optimization_user.htm).

#### Example

To use this code sample, replace the ID placeholders—for example, _Service Appointment ID_—with record IDs from your org. Surround the IDs with single quotes: `'08p4E00000017Gq'`.

```apex
FSL.OAAS a = new FSL.OAAS();

//SET the horizon interval
DateTime start = DateTime.newInstanceGmt(DateTime.Now().dateGmt(), Time.newInstance(0,0,0,0));
DateTime finish = start.addDays(3);
FSL.TimeInterval horizon = new FSL.TimeInterval(start,finish);

//SELECT the candidatesServices
List<ServiceAppointment> services = [SELECT Id FROM ServiceAppointment WHERE Id IN
    (SERVICE_APPOINTMENT_ID,SERVICE_APPOINTMENT_ID) ];
SET<Id> candidatesIds = new SET<Id>();
FOR(ServiceAppointment service : services) {
    candidatesIds.add(service.Id);
}

//SET the RSO required appointment services
Set<Id> requiredSaIds = new Set<Id>();
List<ServiceAppointment> services2 = [SELECT Id FROM ServiceAppointment WHERE Id=SERVICE_APPOINTMENT_ID];
FOR(ServiceAppointment service : services2) {
    requiredSaIds.add(service.Id);
}

//START the RSO process
Id requestId = a.resourceDayOptimization(SERVICE_RESOURCE_ID,SCHEDULING_POLICY_ID,
    ​horizon,false,true,50,candidatesIds,requiredSaIds,60,DateTime.newInstance(2018,1,0,0,0,0));
```

Where `SERVICE_APPOINTMENT_ID`, `SERVICE_RESOURCE_ID`, and `SCHEDULING_POLICY_ID` are variables.

### resourceDayOptimization(resourceId, policyId, horizon, includeAllTasks, includeOnlyResourceFutureSA, radius, candidateSas, unschedulableServices, maxOptRuntime)

Returns the optimization request ID with the details of the optimization call. This method runs resource schedule optimization—the optimization of a single service resource’s schedule—using the parameters provided.

#### Signature

`public static Id resourceDayOptimization(Id resourceId, Id policyId, FSL.TimeInterval horizon, Boolean includeAllTasks, Boolean includeOnlyResourceFutureSA, Decimal radius, Set<String> candidateSas, Set<String> unschedulableServices, Decimal maxOptRuntime)`


#### Parameters

- _resourceId_

  - : Type: [Id](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_id.htm#apex_methods_system_id)

    The record ID of the service resource whose schedule is being optimized.

- _policyId_

  - : Type: [Id](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_id.htm#apex_methods_system_id)

    The record ID of the scheduling policy being used to schedule the service appointment.

- _horizon_

  - : Type: [FSL.TimeInterval](https://developer.salesforce.com/docs/service/field-service-dev/timeinterval/apex-class-fsl-timeinterval.md#timeinterval-class)

    The time frame used to run resource schedule optimization.

- _includeAllTasks_

  - : Type: [Boolean](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_boolean.htm#apex_methods_system_boolean)

    If `true`, all relevant service appointments within the time frame are considered during optimization. If `false`, only unscheduled service appointments are considered, and all scheduled service appointments are pinned (unmovable).

- _includeOnlyResourceFutureSA_

  - : Type: [Boolean](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_boolean.htm#apex_methods_system_boolean)

    If `true`, only service appointments that are already assigned to the service resource are considered during optimization. If `false`, service appointments assigned to other service resources are also considered.

- _radius_

  - : Type: [Decimal](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_decimal.htm#apex_methods_system_decimal)

    The suggested distance between required service appointments and adjacent appointments. Required appointments are defined by the _unschedulableServices_ parameter. Resource schedule optimization tries to group service appointments so that their distance from a required appointment is less than this radius. Appointments that are further from a required appointment can still be scheduled, but are deprioritized. If `null`, the data is not filtered based on the radius.

- _candidateSas_

  - : Type: [Set](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_set.htm#apex_methods_system_set)\<[Id](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_id.htm#apex_methods_system_id)>

    Set of IDs of service appointments that are candidates for scheduling.

- _unschedulableServices_

  - : Type: [Set](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_set.htm#apex_methods_system_set)\<[Id](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_id.htm#apex_methods_system_id)>

    Set of IDs of service appointments that are required (pinned), meaning they must remain on the schedule during resource schedule optimization

- _maxOptRuntime_

  - : Type: [Decimal](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_decimal.htm#apex_methods_system_decimal)

    Total time in seconds during which the optimization results must be returned. This parameter only enforces the optimization time, and doesn't include optimization queue or Apex job queue times. If `null`, the default value of 30 seconds is used.

#### Usage

To learn more about resource schedule optimization, see [Optimize a Single Resource’s Schedule](https://help.salesforce.com/articleView?id=pfs_resource_optimization_user.htm).

#### Return Value

Type: [Id](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_id.htm#apex_methods_system_id)

Record ID of the optimization request.

### resourceDayOptimization(resourceId, policyId, horizon, includeAllTasks, includeOnlyResourceFutureSA, radius, candidateSas, unschedulableServices, maxOptRuntime, nowTimeOnSchedule)

Returns the optimization request ID with the details of the optimization call. This method runs resource schedule optimization—the optimization of a single service resource’s schedule—using the parameters provided.

#### Signature

`public static Id resourceDayOptimization(Id resourceId, Id policyId, FSL.TimeInterval horizon, Boolean includeAllTasks, Boolean includeOnlyResourceFutureSA, Decimal radius, Set<String> candidateSas, Set<String> unschedulableServices, Decimal maxOptRuntime, Datetime nowTimeOnSchedule)`


#### Parameters

- _resourceId_

  - : Type: [Id](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_id.htm#apex_methods_system_id)

    The record ID of the service resource whose schedule is being optimized.

- _policyId_

  - : Type: [Id](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_id.htm#apex_methods_system_id)

    The record ID of the scheduling policy being used to schedule the service appointment.

- _horizon_

  - : Type: [FSL.TimeInterval](https://developer.salesforce.com/docs/service/field-service-dev/timeinterval/apex-class-fsl-timeinterval.md#timeinterval-class)

    The time frame used to run resource schedule optimization.

- _includeAllTasks_

  - : Type: [Boolean](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_boolean.htm#apex_methods_system_boolean)

    If `true`, all relevant service appointments within the time frame are considered during optimization. If `false`, only unscheduled service appointments are considered, and all scheduled service appointments are pinned (unmovable).

- _includeOnlyResourceFutureSA_

  - : Type: [Boolean](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_boolean.htm#apex_methods_system_boolean)

    If `true`, only service appointments that are already assigned to the service resource are considered during optimization. If `false`, service appointments assigned to other service resources are also considered.

- _radius_

  - : Type: [Decimal](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_decimal.htm#apex_methods_system_decimal)

    The suggested distance between required service appointments and adjacent appointments. Required appointments are defined by the _unschedulableServices_ and `nowTimeOnSchedule` parameters. Resource schedule optimization tries to group service appointments so that their distance from a required appointment is less than this radius. Appointments that are further from a required appointment can still be scheduled, but are deprioritized. If `null`, the data is not filtered based on the radius.

- _candidateSas_

  - : Type: [Set](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_set.htm#apex_methods_system_set)\<[Id](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_id.htm#apex_methods_system_id)>

    Set of IDs of service appointments that are candidates for scheduling.

- _unschedulableServices_

  - : Type: [Set](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_set.htm#apex_methods_system_set)\<[Id](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_id.htm#apex_methods_system_id)>

    Set of IDs of service appointments that are required, meaning they must remain on the schedule during resource schedule optimization. These appointments may be moved to a different time slot, but they will continue to comply with their Earliest Start Permitted and Due Date values.

- _maxOptRuntime_

  - : Type: [Decimal](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_decimal.htm#apex_methods_system_decimal)

    Total time in seconds during which the optimization results must be returned. This parameter only enforces the optimization time, and doesn't include optimization queue or Apex job queue times. If `null`, the default value of 30 seconds is used.

- _nowTimeOnSchedule_

  - : Type: [Datetime](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_datetime.htm#apex_methods_system_datetime)

    Optional. An appointment whose scheduled start time is earlier than this time is considered required and isn’t updated during resource schedule optimization. Because resource schedule optimization is asynchronous, this parameter indicates when optimization was initiated. For example, if `nowTimeOnSchedule` is set to April 17, 2018, 10:30, appointments with an earlier scheduled start time are considered required and excluded from resource schedule optimization.

#### Return Value

Type: [Id](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_id.htm#apex_methods_system_id)

Record ID of the optimization request.

#### Usage

To learn more about resource schedule optimization, see [Optimize a Single Resource’s Schedule](https://help.salesforce.com/articleView?id=pfs_resource_optimization_user.htm).

#### Example

```apex
FSL.OAAS a = new FSL.OAAS();

//SET the horizon interval
DateTime start = DateTime.newInstanceGmt(DateTime.Now().dateGmt(), Time.newInstance(0,0,0,0));
DateTime finish = start.addDays(3);
FSL.TimeInterval horizon = new FSL.TimeInterval(start,finish);

//SELECT the candidatesServices
List<ServiceAppointment> services = [SELECT Id FROM ServiceAppointment WHERE Id IN ('08p4E00000017Gp','08p4E00000017Go') ];
SET<Id> candidatesIds = new SET<Id>();
FOR(ServiceAppointment service : services) {
    candidatesIds.add(service.Id);
}

//SET the RSO required appointment services
Set<Id> requiredSaIds = new Set<Id>();
List<ServiceAppointment> services2 = [SELECT Id FROM ServiceAppointment WHERE Id='08p4E00000017Gq'];
FOR(ServiceAppointment service : services2) {
    requiredSaIds.add(service.Id);
}

//START the RSO process
Id requestId = a.resourceDayOptimization('0Hn4E0000004JRS','a1w4E000000Ac6S',horizon,false,true,50,
    ​candidatesIds,requiredSaIds,60,DateTime.newInstance(2018,1,0,0,0,0));
```
