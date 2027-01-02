---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f96fe1225bce197a0a6021b99f88d092318974cf9dfc695e9a55210c247daadf
title: ServiceAppointmentRequestInfo Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-lxscheduler/serviceappointmentrequestinfo/apex-class-lxscheduler-serviceappointmentrequestinfo.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-lxscheduler-serviceappointmentrequestinfo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 92c8ba5868691c5c697dfea11f4cf6d1b69ad9eb107c780fbc1064447ba3bf42
products:
  - Salesforce Platform
---

# ServiceAppointmentRequestInfo Class

Represents the list of parameters that are passed to the ServiceResourceScheduleHandler interface. This class is implemented internally by Apex.

## Namespace

[LxScheduler](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-lxscheduler.md)

-   **[ServiceAppointmentRequestInfo Constructors](#serviceappointmentrequestinfo-constructors)**  

-   **[ServiceAppointmentRequestInfo Methods](#serviceappointmentrequestinfo-methods)**  


## ServiceAppointmentRequestInfo Constructors

The following are constructors for `ServiceAppointmentRequestInfo`.

-   **[ServiceAppointmentRequestInfo(startDate, endDate, ServiceResources, SchedulingPolicyId, workTypeGroupId, accountId, primaryResourceId, workTypeId, correlationId)](#serviceappointmentrequestinfostartdate-enddate-serviceresources-schedulingpolicyid-worktypegroupid-accountid-primaryresourceid-worktypeid-correlationid)**  


    Creates a new instance of the `lxscheduler.ServiceAppointmentRequestInfo` class using the specified start date, end date, service resources, scheduling policy, work type group, accound ID, primary resource, work type, and correlation.


### `ServiceAppointmentRequestInfo(startDate, endDate, ServiceResources, SchedulingPolicyId, workTypeGroupId, accountId, primaryResourceId, workTypeId, correlationId)`

Creates a new instance of the `lxscheduler.ServiceAppointmentRequestInfo` class using the specified start date, end date, service resources, scheduling policy, work type group, accound ID, primary resource, work type, and correlation.

#### Signature

`public ServiceAppointmentRequestInfo(Datetime startDate, Datetime endDate, List<lxscheduler.ServiceResourceInfo> ServiceResources, String SchedulingPolicyId, String workTypeGroupId, String accountId, String primaryResourceId, String workTypeId, String correlationId)`



#### Parameters

-   **_startDate_**:

    Type: [Datetime](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/datetime/apex-methods-system-datetime.md#datetime-class)

    The start date and time for which unavailable time slots are requested.

-   **_endDate_**:

    Type: [Datetime](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/datetime/apex-methods-system-datetime.md#datetime-class)

    The end date and time for which unavailable time slots are requested.

-   **_ServiceResources_**:

    Type: List\<lxscheduler.ServiceResourceInfo\>

    The list of requested service resources for the unavailable time slots.

-   **_SchedulingPolicyId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The ID of the scheduling policy .

-   **_workTypeGroupId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The work type group ID.

-   **_accountId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The account ID of an existing user.

-   **_primaryResourceId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The ID of the primary service resource.

-   **_workTypeId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The work type ID.

-   **_correlationId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    A unique identifier for a service appointment request.


## ServiceAppointmentRequestInfo Methods

The following are methods for `ServiceAppointmentRequestInfo`.

-   **[getAccountId()](#getaccountid)**  


    Returns the account ID of the customer if the API request contains one.

-   **[getCorrelationId()](#getcorrelationid)**  


    Returns a unique identifier for a request.

-   **[getEndDate()](#getenddate)**  


    Returns the end date and time for which unavailable time slots are requested.

-   **[getPrimaryResourceId()](#getprimaryresourceid)**  


    Returns the ID of the primary service resource.

-   **[getSchedulingPolicyId()](#getschedulingpolicyid)**  


    Returns the ID of the scheduling policy that the API request contains.

-   **[getServiceResources()](#getserviceresources)**  


    Returns the list of requested service resources for the unavailable time slots.

-   **[getStartDate()](#getstartdate)**  


    Returns the start date and time for which unavailable time slots are requested.

-   **[getWorkTypeGroupId()](#getworktypegroupid)**  


    Returns the work type group ID if the API request contains one.

-   **[getWorkTypeId()](#getworktypeid)**  


    Returns the work type ID if the API request contains one.


### getAccountId()

Returns the account ID of the customer if the API request contains one.

#### Signature

`public String getAccountId()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getCorrelationId()

Returns a unique identifier for a request.

#### Signature

`public String getCorrelationId()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getEndDate()

Returns the end date and time for which unavailable time slots are requested.

#### Signature

`public Datetime getEndDate()`



#### Return Value

Type: [Datetime](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/datetime/apex-methods-system-datetime.md#datetime-class)

### getPrimaryResourceId()

Returns the ID of the primary service resource.

#### Signature

`public String getPrimaryResourceId()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getSchedulingPolicyId()

Returns the ID of the scheduling policy that the API request contains.

#### Signature

`public String getSchedulingPolicyId()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getServiceResources()

Returns the list of requested service resources for the unavailable time slots.

#### Signature

`public List<lxscheduler.ServiceResourceInfo> getServiceResources()`



#### Return Value

Type: List\<lxscheduler.ServiceResourceInfo>

### getStartDate()

Returns the start date and time for which unavailable time slots are requested.

#### Signature

`public Datetime getStartDate()`



#### Return Value

Type: [Datetime](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/datetime/apex-methods-system-datetime.md#datetime-class)

### getWorkTypeGroupId()

Returns the work type group ID if the API request contains one.

#### Signature

`public String getWorkTypeGroupId()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getWorkTypeId()

Returns the work type ID if the API request contains one.

#### Signature

`public String getWorkTypeId()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

