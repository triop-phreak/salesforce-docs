---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 421e0cee96c2b600dc19ad13eced68f1de95f82379f1bb8d44424aff061822fe
title: VisitRecurrenceDetails Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/apex-reference/ns-healthcloudext/visitrecurrencedetails/apex-class-healthcloudext-visitrecurrencedetails.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/apex-class-healthcloudext-visitrecurrencedetails.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3a90b3eeeca7b512ae7aabd473bf4c1845201b3305a0d0ee42f3f22fb5f57eef
products:
  - Health
---

# VisitRecurrenceDetails Class

Represents one recurring series for home visits. Each series defines a recurrence pattern and can override request-level defaults.

## Namespace

[healthcloudext](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/apex-namespace-healthcloudext.md)

- **[VisitRecurrenceDetails Properties](#visitrecurrencedetails-properties)**

## VisitRecurrenceDetails Properties

The following are properties for `VisitRecurrenceDetails`.

- **[isTimeSlotFromOperatingHours](#istimeslotfromoperatinghours)**


    Indicates whether time slots are derived from operating hours instead of the visitTimeSlots list. When true, operating hours take precedence over explicit slots.

- **[nextStartDate](#nextstartdate)**


    Next recurrence occurrence after this series' last scheduled visit. The value is written at the end of each scheduling run and used to start the next scheduling cycle.

- **[operatingHoursId](#operatinghoursid)**


    ID of the operating hours record used to derive time slots when isTimeSlotFromOperatingHours is true.

- **[recurrenceOrder](#recurrenceorder)**


    Position of this series relative to the other series in the request.

- **[rrule](#rrule)**


    RFC 5545 recurrence rule that defines the visit pattern for this series.

- **[schedulingPolicyId](#schedulingpolicyid)**


    ID of the scheduling policy for this series. This value overrides the request-level scheduling policy.

- **[serviceTerritoryId](#serviceterritoryid)**


    ID of the service territory for this series. This value overrides the request-level service territory.

- **[startDate](#startdate)**


    Anchor date that the recurrence rule is expanded from, interpreted in the effective time zone.

- **[visitAddress](#visitaddress)**


    Visit address for this series. This value overrides the request-level visit address.

- **[visitSourceId](#visitsourceid)**


    ID of the source record for this series. Series in the same request can reference different source records.

- **[visitTimeSlots](#visittimeslots)**


    Explicit time-of-day slots for this series. These slots are ignored when isTimeSlotFromOperatingHours is true.

- **[visitWorkTypes](#visitworktypes)**


    Work type configurations for this series. A non-null value replaces the request-level configuration for that field. A null value inherits the request-level configuration.

### `isTimeSlotFromOperatingHours`

Indicates whether time slots are derived from operating hours instead of the visitTimeSlots list. When true, operating hours take precedence over explicit slots.

#### Signature

`@AuraEnabled global Boolean isTimeSlotFromOperatingHours {get; set;}`


#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_boolean.htm)

### `nextStartDate`

Next recurrence occurrence after this series' last scheduled visit. The value is written at the end of each scheduling run and used to start the next scheduling cycle.

#### Signature

`@AuraEnabled global Date nextStartDate {get; set;}`


#### Property Value

Type: [Date](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_date.htm)

### `operatingHoursId`

ID of the operating hours record used to derive time slots when isTimeSlotFromOperatingHours is true.

#### Signature

`@AuraEnabled global String operatingHoursId {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `recurrenceOrder`

Position of this series relative to the other series in the request.

#### Signature

`@AuraEnabled global Integer recurrenceOrder {get; set;}`


#### Property Value

Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm)

### `rrule`

RFC 5545 recurrence rule that defines the visit pattern for this series.

#### Signature

`@AuraEnabled global String rrule {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `schedulingPolicyId`

ID of the scheduling policy for this series. This value overrides the request-level scheduling policy.

#### Signature

`@AuraEnabled global String schedulingPolicyId {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `serviceTerritoryId`

ID of the service territory for this series. This value overrides the request-level service territory.

#### Signature

`@AuraEnabled global String serviceTerritoryId {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `startDate`

Anchor date that the recurrence rule is expanded from, interpreted in the effective time zone.

#### Signature

`@AuraEnabled global Date startDate {get; set;}`


#### Property Value

Type: [Date](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_date.htm)

### `visitAddress`

Visit address for this series. This value overrides the request-level visit address.

#### Signature

`@AuraEnabled global healthcloudext.VisitAddress visitAddress {get; set;}`


#### Property Value

Type: [healthcloudext.VisitAddress](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/visitaddress/apex-class-healthcloudext-visitaddress.md#visitaddress-class)

### `visitSourceId`

ID of the source record for this series. Series in the same request can reference different source records.

#### Signature

`@AuraEnabled global String visitSourceId {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `visitTimeSlots`

Explicit time-of-day slots for this series. These slots are ignored when isTimeSlotFromOperatingHours is true.

#### Signature

`@AuraEnabled global List<healthcloudext.VisitTimeSlot> visitTimeSlots {get; set;}`


#### Property Value

Type: List\<[healthcloudext.VisitTimeSlot](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/visittimeslot/apex-class-healthcloudext-visittimeslot.md#visittimeslot-class)>

### `visitWorkTypes`

Work type configurations for this series. A non-null value replaces the request-level configuration for that field. A null value inherits the request-level configuration.

#### Signature

`@AuraEnabled global List<healthcloudext.VisitWorkType> visitWorkTypes {get; set;}`


#### Property Value

Type: List\<[healthcloudext.VisitWorkType](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/visitworktype/apex-class-healthcloudext-visitworktype.md#visitworktype-class)>
