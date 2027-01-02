---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7476d8af9e02e748682e2578029eea22d5ed05301b824e7ab6159a549db198a2
title: GetAppointmentSlotsInputBuilder Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-lxscheduler/getappointmentslotsinputbuilder/apex-class-lxscheduler-getappointmentslotsinputbuilder.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-lxscheduler-getappointmentslotsinputbuilder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f5b363831098b68d7baba1b7d171fb7c1773992b9271a09a48087c25db8b005d
products:
  - Salesforce Platform
---

# GetAppointmentSlotsInputBuilder Class

Contains methods to build an instance of the `lxscheduler.GetAppointmentSlotsInput` class.

A Builder object is obtained by invoking one of the `GetAppointmentSlotsInputBuilder` methods defined by the `GetAppointmentSlotsInput` class.

## Namespace

[LxScheduler](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-lxscheduler.md)

-   **[GetAppointmentSlotsInputBuilder Methods](#getappointmentslotsinputbuilder-methods)**  


## GetAppointmentSlotsInputBuilder Methods

The following are methods for `GetAppointmentSlotsInputBuilder`.

-   **[build()](#build)**  


    Returns an instance of the `lxscheduler.GetAppointmentSlotsInput` object.

-   **[setAccountId(accountId)](#setaccountidaccountid)**  


    Sets the ID of the associated account for which you want to create appointments.

-   **[setAllowConcurrentScheduling(allowConcurrentScheduling)](#setallowconcurrentschedulingallowconcurrentscheduling)**  


    Allows the scheduling of concurrent appointments.

-   **[setApiVersion(apiVersion)](#setapiversionapiversion)**  


    Sets the API version of the business logic for the `getAppointmentSlots` method.

-   **[setCorrelationId(correlationId)](#setcorrelationidcorrelationid)**  


    Sets the correlation ID.

-   **[setEndTime(endTime)](#setendtimeendtime)**  


    Sets the scheduling end time.

-   **[setEngagementChannelTypeIds(engagementChannelTypeIds)](#setengagementchanneltypeidsengagementchanneltypeids)**  


    Sets an engagement channel type.

-   **[setPrimaryResourceId(primaryResourceId)](#setprimaryresourceidprimaryresourceid)**  


    Sets the ID of the primary resource.

-   **[setRequiredResourceIds(requiredResourceIds)](#setrequiredresourceidsrequiredresourceids)**  


    Sets the resource IDs.

-   **[setSchedulingPolicyId(schedulingPolicyId)](#setschedulingpolicyidschedulingpolicyid)**  


    Sets the ID of the `AppointmentSchedulingPolicy` object.

-   **[setStartTime(startTime)](#setstarttimestarttime)**  


    Sets the scheduling start time.

-   **[setTerritoryIds(territoryIds)](#setterritoryidsterritoryids)**  


    Sets the IDs of service territories.

-   **[setWorkType(workType)](#setworktypeworktype)**  


    Sets the type of work to be performed.

-   **[setWorkTypeGroupId(workTypeGroupId)](#setworktypegroupidworktypegroupid)**  


    Sets the ID of the work type group.


### `build()`

Returns an instance of the `lxscheduler.GetAppointmentSlotsInput` object.

#### Signature

`public lxscheduler.GetAppointmentSlotsInput build()`



#### Return Value

Type: [lxscheduler.GetAppointmentSlotsInput](https://developer.salesforce.com/docs/platform/apex-ref/references/getappointmentslotsinput/apex-class-lxscheduler-getappointmentslotsinput.md#getappointmentslotsinput-class)

### `setAccountId(accountId)`

Sets the ID of the associated account for which you want to create appointments.

#### Signature

`public lxscheduler.GetAppointmentSlotsInputBuilder setAccountId(String accountId)`



#### Parameters

-   **_accountId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The ID of the associated account.


#### Return Value

Type: [lxscheduler.GetAppointmentSlotsInputBuilder](#getappointmentslotsinputbuilder-class)

### `setAllowConcurrentScheduling(allowConcurrentScheduling)`

Allows the scheduling of concurrent appointments.

#### Signature

`public lxscheduler.GetAppointmentSlotsInputBuilder setAllowConcurrentScheduling(Boolean allowConcurrentScheduling)`



#### Parameters

-   **_allowConcurrentScheduling_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

    If true, allows scheduling of concurrent appointments in a time slot. If false, concurrent appointments are not allowed. The default is false. Available in API version 47.0 and later.


#### Return Value

Type: [lxscheduler.GetAppointmentSlotsInputBuilder](#getappointmentslotsinputbuilder-class)

### `setApiVersion(apiVersion)`

Sets the API version of the business logic for the `getAppointmentSlots` method.

#### Signature

`public lxscheduler.GetAppointmentSlotsInputBuilder setApiVersion(Double apiVersion)`



#### Parameters

-   **_apiVersion_**:

    Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/double/apex-methods-system-double.md#double-class)


#### Usage

The specified parameter must use the correct API version. For example, if API version is set to 45.0 and _primaryResourceId_ is set (which is available in API version 48.0 and later), then this field is ignored. If no API version or incorrect API version is passed in the request body, by default the latest version is used.

**note:** The API is available since version 45.0.

#### Return Value

Type: [lxscheduler.GetAppointmentSlotsInputBuilder](#getappointmentslotsinputbuilder-class)

### `setCorrelationId(correlationId)`

Sets the correlation ID.

#### Signature

`public lxscheduler.GetAppointmentSlotsInputBuilder setCorrelationId(String correlationId)`



#### Parameters

-   **_correlationId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    ID to pass

    custom information to the `ServiceResourceScheduleHandler` Apex interface. For example, you can use the correlation ID to identify the app, website, or any other external system that calls this Apex interface implementation. If you don’t pass a custom value, a randomly generated identifier is passed. Available in API version 53.0 and later.


#### Return Value

Type: [lxscheduler.GetAppointmentSlotsInputBuilder](#getappointmentslotsinputbuilder-class)

### `setEndTime(endTime)`

Sets the scheduling end time.

#### Signature

`public lxscheduler.GetAppointmentSlotsInputBuilder setEndTime(String endTime)`



#### Parameters

-   **_endTime_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The latest time that a time slot can end (inclusive). If end time is not specified, it defaults to 31 days.


#### Usage

The specified string should use the standard date format “['yyyy-MM-dd\\’T\\’HH:mm:ssZ']” in the local time zone. Defaults to the user’s time zone.

#### Return Value

Type: [lxscheduler.GetAppointmentSlotsInputBuilder](#getappointmentslotsinputbuilder-class)

### `setEngagementChannelTypeIds(engagementChannelTypeIds)`

Sets an engagement channel type.

#### Signature

`public lxscheduler.GetAppointmentSlotsInputBuilder setEngagementChannelTypeIds(List<String> engagementChannelTypeIds)`



#### Parameters

-   **_engagementChannelTypeIds_**:

    Type: List\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)\>

    The ID of the engagement channel type record. The availability of time slots is filtered based on the engagement channel type selected. This field is available in API version 56.0 and later.

    **note:** This field supports only one engagement channel type ID.


#### Return Value

Type: [lxscheduler.GetAppointmentSlotsInputBuilder](#getappointmentslotsinputbuilder-class)

#### Usage

You can use engagement channel types only in these cases:

-   The **Schedule Appointments Using Engagement Channels** setting is enabled in Salesforce Scheduler Settings in your Salesforce org.
-   Shifts are defined in the scheduling policy. For more information on setting up shifts in scheduling policy, see [Define Shift Rules in Scheduling Policy](https://help.salesforce.com/s/articleView?id=platform.ls_use_shifts_to_determine_time_slots.htm&type=5).

    **note:** Engagement channel types are not supported with operating-hours rules in the scheduling policy.


### `setPrimaryResourceId(primaryResourceId)`

Sets the ID of the primary resource.

#### Signature

`public lxscheduler.GetAppointmentSlotsInputBuilder setPrimaryResourceId(String primaryResourceId)`



#### Parameters

-   **_primaryResourceId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The ID of the primary resource in multi-resource scheduling. Required only when multi-resource scheduling is enabled. Available in API version 48.0 and later.


#### Return Value

Type: [lxscheduler.GetAppointmentSlotsInputBuilder](#getappointmentslotsinputbuilder-class)

### `setRequiredResourceIds(requiredResourceIds)`

Sets the resource IDs.

#### Signature

`public lxscheduler.GetAppointmentSlotsInputBuilder setRequiredResourceIds(List<String> requiredResourceIds)`



#### Parameters

-   **_requiredResourceIds_**:

    Type: List\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)\> List of resource IDs that must be available during the time slot. This is a required field.


#### Return Value

Type: [lxscheduler.GetAppointmentSlotsInputBuilder](#getappointmentslotsinputbuilder-class)

### `setSchedulingPolicyId(schedulingPolicyId)`

Sets the ID of the `AppointmentSchedulingPolicy` object.

#### Signature

`public lxscheduler.GetAppointmentSlotsInputBuilder setSchedulingPolicyId(String schedulingPolicyId)`



#### Parameters

-   **_schedulingPolicyId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    If no scheduling policy is passed in the request body, the default configurations are used.


#### Return Value

Type: [lxscheduler.GetAppointmentSlotsInputBuilder](#getappointmentslotsinputbuilder-class)

### `setStartTime(startTime)`

Sets the scheduling start time.

#### Signature

`public lxscheduler.GetAppointmentSlotsInputBuilder setStartTime(String startTime)`



#### Parameters

-   **_startTime_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The earliest time that a time slot can begin (inclusive). Defaults to the current time of the request, if empty.


#### Usage

The specified string should use the standard date format “['yyyy-MM-dd\\’T\\’HH:mm:ssZ']” in the local time zone. Defaults to the user’s time zone.

#### Return Value

Type: [lxscheduler.GetAppointmentSlotsInputBuilder](#getappointmentslotsinputbuilder-class)

### `setTerritoryIds(territoryIds)`

Sets the IDs of service territories.

#### Signature

`public lxscheduler.GetAppointmentSlotsInputBuilder setTerritoryIds(List<String> territoryIds)`



#### Parameters

-   **_territoryIds_**:

    Type: List\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)\> List of IDs of service territories, where the work that is being requested is performed. This is a required field.


#### Return Value

Type: [lxscheduler.GetAppointmentSlotsInputBuilder](#getappointmentslotsinputbuilder-class)

### `setWorkType(workType)`

Sets the type of work to be performed.

#### Signature

`public lxscheduler.GetAppointmentSlotsInputBuilder setWorkType(lxscheduler.WorkType workType)`



#### Parameters

-   **_workType_**:

    Type: [lxscheduler.WorkType](https://developer.salesforce.com/docs/platform/apex-ref/references/worktype/apex-class-lxscheduler-worktype.md#worktype-class)

    This method takes input as an instance of the `lxscheduler.WorkType` class. Build the instance of the input class using the `lxscheduler.WorkTypeBuilder` class.

    Required if _workTypeGroupId_ is not given.


#### Return Value

Type: [lxscheduler.GetAppointmentSlotsInputBuilder](#getappointmentslotsinputbuilder-class)

### `setWorkTypeGroupId(workTypeGroupId)`

Sets the ID of the work type group.

#### Signature

`public lxscheduler.GetAppointmentSlotsInputBuilder setWorkTypeGroupId(String workTypeGroupId)`



#### Parameters

-   **_workTypeGroupId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The ID of the work type group containing the work types that are being performed.


#### Return Value

Type: [lxscheduler.GetAppointmentSlotsInputBuilder](#getappointmentslotsinputbuilder-class)

