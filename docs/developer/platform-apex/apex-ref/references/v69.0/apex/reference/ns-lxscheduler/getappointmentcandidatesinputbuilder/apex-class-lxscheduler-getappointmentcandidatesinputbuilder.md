---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d41eb7e077aa6f8a3105ffe3dc942c862ae11827b80971e152d1ea25ce0e129a
title: GetAppointmentCandidatesInputBuilder Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-lxscheduler/getappointmentcandidatesinputbuilder/apex-class-lxscheduler-getappointmentcandidatesinputbuilder.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-lxscheduler-getappointmentcandidatesinputbuilder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f910d7cfb6c0ce8bd4c76676850a9f925051436dc29aa3b591236043f96f8e15
products:
  - Salesforce Platform
---

# GetAppointmentCandidatesInputBuilder Class

Contains methods to build an instance of the `lxscheduler.GetAppointmentCandidatesInput` class.

A Builder object is obtained by invoking one of the `GetAppointmentCandidatesInputBuilder` methods defined by the `GetAppointmentCandidatesInput` class.

## Namespace

[LxScheduler](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-lxscheduler.md)

-   **[GetAppointmentCandidatesInputBuilder Methods](#getappointmentcandidatesinputbuilder-methods)**  


## GetAppointmentCandidatesInputBuilder Methods

The following are methods for `GetAppointmentCandidatesInputBuilder`.

-   **[build()](#build)**  


    Returns an instance of the `lxscheduler.GetAppointmentCandidatesInput` object.

-   **[setAccountId(accountId)](#setaccountidaccountid)**  


    Sets the ID of the associated account for which you want to create the appointments.

-   **[setAllowConcurrent(allowConcurrent)](#setallowconcurrentallowconcurrent)**  


    Allows the scheduling of concurrent appointments.

-   **[setApiVersion(apiVersion)](#setapiversionapiversion)**  


    Sets the API version of the business logic for the `getAppointmentCandidates` method.

-   **[setCorrelationId(correlationId)](#setcorrelationidcorrelationid)**  


    Sets the correlation ID.

-   **[setEndTime(endTime)](#setendtimeendtime)**  


    Sets the scheduling end time.

-   **[setEngagementChannelTypeIds(engagementChannelTypeIds)](#setengagementchanneltypeidsengagementchanneltypeids)**  


    Sets an engagement channel type.

-   **[setFilterByResources(filterByResources)](#setfilterbyresourcesfilterbyresources)**  


    Enables filtering resources using a comma-separated list of service resource IDs.

-   **[setResourceLimitApptDistribution(resourceLimitApptDistribution)](#setresourcelimitapptdistributionresourcelimitapptdistribution)**  


    Sets the number of service resources to show during appointment scheduling.

-   **[setSchedulingPolicyId(schedulingPolicyId)](#setschedulingpolicyidschedulingpolicyid)**  


    Sets the ID of the AppointmentSchedulingPolicy object.

-   **[setStartTime(startTime)](#setstarttimestarttime)**  


    Sets the scheduling start time to the specified time.

-   **[setTerritoryIds(territoryIds)](#setterritoryidsterritoryids)**  


    Sets the service territory IDs.

-   **[setWorkType(workType)](#setworktypeworktype)**  


    Sets the type of work to be performed.

-   **[setWorkTypeGroupId(workTypeGroupId)](#setworktypegroupidworktypegroupid)**  


    Sets the ID of the work type group.


### `build()`

Returns an instance of the `lxscheduler.GetAppointmentCandidatesInput` object.

#### Signature

`public lxscheduler.GetAppointmentCandidatesInput build()`



#### Return Value

Type: [lxscheduler.GetAppointmentCandidatesInput](https://developer.salesforce.com/docs/platform/apex-ref/references/getappointmentcandidatesinput/apex-class-lxscheduler-getappointmentcandidatesinput.md#getappointmentcandidatesinput-class)

### `setAccountId(accountId)`

Sets the ID of the associated account for which you want to create the appointments.

#### Signature

`public lxscheduler.GetAppointmentCandidatesInputBuilder setAccountId(String accountId)`



#### Parameters

-   **_accountId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: [LxScheduler.GetAppointmentCandidatesInputBuilder](#getappointmentcandidatesinputbuilder-class)

### `setAllowConcurrent(allowConcurrent)`

Allows the scheduling of concurrent appointments.

#### Signature

`public lxscheduler.GetAppointmentCandidatesInputBuilder setAllowConcurrent(Boolean allowConcurrent)`



#### Parameters

-   **_allowConcurrent_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

    If true, allows scheduling of concurrent appointments in a time slot. The default is false.

    Available in API version 47.0 and later.


#### Return Value

Type: [LxScheduler.GetAppointmentCandidatesInputBuilder](#getappointmentcandidatesinputbuilder-class)

### `setApiVersion(apiVersion)`

Sets the API version of the business logic for the `getAppointmentCandidates` method.

#### Signature

`public lxscheduler.GetAppointmentCandidatesInputBuilder setApiVersion(Double apiVersion)`



#### Parameters

-   **_apiVersion_**:

    Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/double/apex-methods-system-double.md#double-class)


#### Usage

The specified parameter must use the correct API version. For example, if API version is set to 45.0 and _filterByResources_ is set (which is available in API version 51.0 and later), then this field is ignored. If no API version or incorrect API version is passed in the request body, by default the latest version is used.

**note:** The API is available since version 45.0.

#### Return Value

Type: [LxScheduler.GetAppointmentCandidatesInputBuilder](#getappointmentcandidatesinputbuilder-class)

### `setCorrelationId(correlationId)`

Sets the correlation ID.

#### Signature

`public lxscheduler.GetAppointmentCandidatesInputBuilder setCorrelationId(String correlationId)`



#### Parameters

-   **_correlationId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    ID to pass

    custom information to the `ServiceResourceScheduleHandler` Apex interface. For example, you can use the correlation ID to identify the app, website, or any other external system that calls this Apex interface implementation. If you don’t pass a custom value, a randomly generated identifier is passed. Available in API version 53.0 and later.


#### Return Value

Type: [LxScheduler.GetAppointmentCandidatesInputBuilder](#getappointmentcandidatesinputbuilder-class)

### `setEndTime(endTime)`

Sets the scheduling end time.

#### Signature

`public lxscheduler.GetAppointmentCandidatesInputBuilder setEndTime(String endTime)`



#### Parameters

-   **_endTime_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The latest time that a time slot can end (inclusive).

    **note:** If end time is not specified, it defaults to 31 days.


#### Usage

The specified string should use the standard date format “['yyyy-MM-dd\\’T\\’HH:mm:ssZ']” in the local time zone. Defaults to the user’s time zone.

#### Return Value

Type: [LxScheduler.GetAppointmentCandidatesInputBuilder](#getappointmentcandidatesinputbuilder-class)

### `setEngagementChannelTypeIds(engagementChannelTypeIds)`

Sets an engagement channel type.

#### Signature

`public lxscheduler.GetAppointmentCandidatesInputBuilder setEngagementChannelTypeIds(List<String> engagementChannelTypeIds)`



#### Parameters

-   **_engagementChannelTypeIds_**:

    Type: List\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)\>

    The ID of the engagement channel type record. The availability of service resources is filtered based on the engagement channel type selected. This field is available in API version 56.0 and later.

    **note:** This field supports only one engagement channel type ID.


#### Return Value

Type: [LxScheduler.GetAppointmentCandidatesInputBuilder](#getappointmentcandidatesinputbuilder-class)

#### Usage

You can use engagement channel types only in these cases:

-   The **Schedule Appointments Using Engagement Channels** setting is enabled in Salesforce Scheduler Settings in your Salesforce org.
-   Shifts are defined in the scheduling policy. For more information on setting up shifts in scheduling policy, see [Define Shift Rules in Scheduling Policy](https://help.salesforce.com/s/articleView?id=platform.ls_use_shifts_to_determine_time_slots.htm&type=5).

    **note:** Engagement channel types are not supported with operating-hours rules in the scheduling policy.


### `setFilterByResources(filterByResources)`

Enables filtering resources using a comma-separated list of service resource IDs.

#### Signature

`public lxscheduler.GetAppointmentCandidatesInputBuilder setFilterByResources(List<String> filterByResources)`



#### Parameters

-   **_filterByResources_**:

    Type: List\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)\>

    Gets only eligible resources that are both in the list and in the selected service territory sorted by the order in which the resource IDs are passed. This field is available in API version 51.0 and later.


#### Return Value

Type: [LxScheduler.GetAppointmentCandidatesInputBuilder](#getappointmentcandidatesinputbuilder-class)

### `setResourceLimitApptDistribution(resourceLimitApptDistribution)`

Sets the number of service resources to show during appointment scheduling.

#### Signature

`public lxscheduler.GetAppointmentCandidatesInputBuilder setResourceLimitApptDistribution(Integer resourceLimitApptDistribution)`



#### Parameters

-   **_resourceLimitApptDistribution_**:

    Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

    Specify

    the maximum number of service resources that you want to show during appointment scheduling when appointment distribution is enabled. Available in API version 53.0 and later.


#### Return Value

Type: [LxScheduler.GetAppointmentCandidatesInputBuilder](#getappointmentcandidatesinputbuilder-class)

### `setSchedulingPolicyId(schedulingPolicyId)`

Sets the ID of the AppointmentSchedulingPolicy object.

#### Signature

`public lxscheduler.GetAppointmentCandidatesInputBuilder setSchedulingPolicyId(String schedulingPolicyId)`



#### Parameters

-   **_schedulingPolicyId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The ID of the `AppointmentSchedulingPolicy` object. If no scheduling policy is passed in the request body, the default configurations are used.


#### Return Value

Type: [LxScheduler.GetAppointmentCandidatesInputBuilder](#getappointmentcandidatesinputbuilder-class)

### `setStartTime(startTime)`

Sets the scheduling start time to the specified time.

#### Signature

`public lxscheduler.GetAppointmentCandidatesInputBuilder setStartTime(String startTime)`



#### Parameters

-   **_startTime_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The earliest time that a time slot can begin (inclusive). You can also use a time from the past.


#### Usage

The specified string should use the standard date format “['yyyy-MM-dd\\’T\\’HH:mm:ssZ']” in the local time zone. Defaults to the user’s time zone.

#### Return Value

Type: [LxScheduler.GetAppointmentCandidatesInputBuilder](#getappointmentcandidatesinputbuilder-class)

### `setTerritoryIds(territoryIds)`

Sets the service territory IDs.

#### Signature

`public lxscheduler.GetAppointmentCandidatesInputBuilder setTerritoryIds(List<String> territoryIds)`



#### Parameters

-   **_territoryIds_**:

    Type: List\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)\>

    List of service territory IDs, where the work that is being requested is performed. This is a required field.


#### Return Value

Type: [LxScheduler.GetAppointmentCandidatesInputBuilder](#getappointmentcandidatesinputbuilder-class)

### `setWorkType(workType)`

Sets the type of work to be performed.

#### Signature

`public lxscheduler.GetAppointmentCandidatesInputBuilder setWorkType(lxscheduler.WorkType workType)`



#### Parameters

-   **_workType_**:

    Type: [lxscheduler.WorkType](https://developer.salesforce.com/docs/platform/apex-ref/references/worktype/apex-class-lxscheduler-worktype.md#worktype-class)

    This method takes input as an instance of the `lxscheduler.WorkType` class. Build the instance of the input class using the `lxscheduler.WorkTypeBuilder` class.

    Required if _workTypeGroupId_ is not given. If id of the _workType_ is given, the rest of _workType_ fields are optional.


#### Usage

#### Return Value

Type: [LxScheduler.GetAppointmentCandidatesInputBuilder](#getappointmentcandidatesinputbuilder-class)

### `setWorkTypeGroupId(workTypeGroupId)`

Sets the ID of the work type group.

#### Signature

`public lxscheduler.GetAppointmentCandidatesInputBuilder setWorkTypeGroupId(String workTypeGroupId)`



#### Parameters

-   **_workTypeGroupId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The ID of the work type group containing the work types that are being performed. Required if _workType_ is not given. If _workType_ is given, then you must provide either _id_ or _durationInMinutes_, but not both.


#### Return Value

Type: [LxScheduler.GetAppointmentCandidatesInputBuilder](#getappointmentcandidatesinputbuilder-class)

