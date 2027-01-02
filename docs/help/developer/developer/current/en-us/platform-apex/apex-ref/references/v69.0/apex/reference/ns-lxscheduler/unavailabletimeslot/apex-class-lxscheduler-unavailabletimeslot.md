---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8690d0444e7ca2112b0930060c14c836fbe0ed939375bc58d4b632e67f109d15
title: UnavailableTimeslot Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-lxscheduler/unavailabletimeslot/apex-class-lxscheduler-unavailabletimeslot.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-lxscheduler-unavailabletimeslot.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d7f3607b85d3ea189bc23e744763c05382077c1f78317329214d397b53e90387
products:
  - Salesforce Platform
---

# UnavailableTimeslot Class

Use this class to pass the unavailable time slots to the lxscheduler.ServiceResourceSchedule class. Timezones that differ across operating hours are handled and results are always returned in UTC.

## Namespace

[LxScheduler](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-lxscheduler.md)

-   **[UnavailableTimeslot Constructors](#unavailabletimeslot-constructors)**  

-   **[UnavailableTimeslot Properties](#unavailabletimeslot-properties)**  


## UnavailableTimeslot Constructors

The following are constructors for `UnavailableTimeslot`.

-   **[UnavailableTimeslot(timeMin, timeMax)](#unavailabletimeslottimemin-timemax)**  


    Creates an instance of lxscheduler.UnavailableTimeslot class.


### UnavailableTimeslot(timeMin, timeMax)

Creates an instance of lxscheduler.UnavailableTimeslot class.

#### Signature

`public UnavailableTimeslot(Datetime timeMin, Datetime timeMax)`



#### Parameters

-   **_timeMin_**:

    Type: [Datetime](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/datetime/apex-methods-system-datetime.md#datetime-class)

    Start time of an unavailable time slot.

-   **_timeMax_**:

    Type: [Datetime](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/datetime/apex-methods-system-datetime.md#datetime-class)

    End time of an unavailable time slot.


## UnavailableTimeslot Properties

The following are properties for `UnavailableTimeslot`.

-   **[timeMax](#timemax)**  


    End time of an unavailable time slot.

-   **[timeMin](#timemin)**  


    Start time of an unavailable time slot.


### timeMax

End time of an unavailable time slot.

#### Signature

`public Datetime timeMax {get; set;}`



#### Property Value

Type: [Datetime](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/datetime/apex-methods-system-datetime.md#datetime-class)

### timeMin

Start time of an unavailable time slot.

#### Signature

`public Datetime timeMin {get; set;}`



#### Property Value

Type: [Datetime](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/datetime/apex-methods-system-datetime.md#datetime-class)

