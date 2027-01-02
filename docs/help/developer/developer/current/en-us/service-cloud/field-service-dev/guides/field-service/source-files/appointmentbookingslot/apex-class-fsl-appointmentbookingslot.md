---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cdc2d945aa5f9c397440d7ac2f4e4ed7c12a25ed635951006cccc1ea86af52cf
title: AppointmentBookingSlot Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/field-service-dev/guides/field-service/source-files/appointmentbookingslot/apex-class-fsl-appointmentbookingslot.md
canonical_url: https://developer.salesforce.com/docs/service/field-service-dev/guide/apex-class-fsl-appointmentbookingslot.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3f653f149fe440209428891e06f4209482f11ba13f01b8a7478174af9bcd3456
products:
  - Field Service
---

# AppointmentBookingSlot Class

Represents a booking slot available for a given service appointment. An instance of this class is part of the results returned by the `AppointmentBookingService` and `GradeSlotsService` classes.

## Namespace

[FSL](https://developer.salesforce.com/docs/service/field-service-dev/apex-namespace-fsl.md)

## Example

The debug log shows the relevant parts of the result: `Grade` and `Interval`. The `BestSlotGrades` parameters are private and inaccessible via code.

```apex
AppointmentBookingSlot:
[
Grade=85.1851851851851851851851851851852,
Interval=TimeInterval:
[
2018-01-26 09:00:00,2018-01-26 11:00:00
]
]

```

## AppointmentBookingSlot Properties

`AppointmentBookingSlot` contains the following properties.

### grade

The grade of the available appointment booking slot.

#### Signature

`public Decimal grade {get; set;}`



#### Property Value

Type: [Decimal](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_decimal.htm#apex_methods_system_decimal)

### interval

The time frame of the returned appointment booking slot.

#### Signature

`public FSL.TimeInterval interval {get; set;}`



#### Property Value

Type: [FSL.TimeInterval](https://developer.salesforce.com/docs/service/field-service-dev/timeinterval/apex-class-fsl-timeinterval.md#timeinterval-class)

