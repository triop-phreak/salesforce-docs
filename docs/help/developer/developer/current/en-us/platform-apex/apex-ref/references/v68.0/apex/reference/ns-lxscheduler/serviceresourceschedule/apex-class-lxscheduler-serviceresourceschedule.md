---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 48ad4295d6a8a26d2cd40d1a06ae4b7813b9409c37bfc238b91bdc67d8f307d8
title: ServiceResourceSchedule Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-lxscheduler/serviceresourceschedule/apex-class-lxscheduler-serviceresourceschedule.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-lxscheduler-serviceresourceschedule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 24eb39d799d926faca15aa8bcfbfbe7b0337ff4873dd14c8a8183796b47c32de
products:
  - Salesforce Platform
---

# ServiceResourceSchedule Class

Use this class to pass results from your implemented Apex class to the ServiceResourceScheduleHandler interface methods.

## Namespace

[LxScheduler](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-lxscheduler.md)

-   **[ServiceResourceSchedule Constructors](#serviceresourceschedule-constructors)**  

-   **[ServiceResourceSchedule Properties](#serviceresourceschedule-properties)**  


## ServiceResourceSchedule Constructors

The following are constructors for `ServiceResourceSchedule`.

-   **[ServiceResourceSchedule(serviceResourceId, unavailableTimeslots)](#serviceresourcescheduleserviceresourceid-unavailabletimeslots)**  


    Creates a new instance of lxscheduler.ServiceResourceSchedule class.


### ServiceResourceSchedule(serviceResourceId, unavailableTimeslots)

Creates a new instance of lxscheduler.ServiceResourceSchedule class.

#### Signature

`public ServiceResourceSchedule(String serviceResourceId, Set<lxscheduler.UnavailableTimeslot> unavailableTimeslots)`



#### Parameters

-   **_serviceResourceId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Record

    ID of the service resource.

-   **_unavailableTimeslots_**:

    Type: Set\<lxscheduler.UnavailableTimeslot\>

    An instance of lxscheduler.UnavailableTimeslot class.


## ServiceResourceSchedule Properties

The following are properties for `ServiceResourceSchedule`.

-   **[serviceResourceId](#serviceresourceid)**  


    Record ID of the service resource.

-   **[unavailableTimeslots](#unavailabletimeslots)**  


    An instance of lxscheduler.UnavailableTimeslot class.


### serviceResourceId

Record ID of the service resource.

#### Signature

`public String serviceResourceId {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### unavailableTimeslots

An instance of lxscheduler.UnavailableTimeslot class.

#### Signature

`public Set<lxscheduler.UnavailableTimeslot> unavailableTimeslots {get; set;}`



#### Property Value

Type: Set\<lxscheduler.UnavailableTimeslot>

