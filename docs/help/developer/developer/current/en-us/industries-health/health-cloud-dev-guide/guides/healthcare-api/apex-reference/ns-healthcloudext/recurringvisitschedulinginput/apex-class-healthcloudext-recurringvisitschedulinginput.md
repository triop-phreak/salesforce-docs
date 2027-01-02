---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 276a0a4603a5fd970a18e29202fdd9cfc340b0a09c21696ff11fb0e695146979
title: RecurringVisitSchedulingInput Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/apex-reference/ns-healthcloudext/recurringvisitschedulinginput/apex-class-healthcloudext-recurringvisitschedulinginput.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/apex-class-healthcloudext-recurringvisitschedulinginput.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c6b435bcaf95e474a7685a96663e73287ae20ad4144afc9b0a04901a09857075
products:
  - Health
---

# RecurringVisitSchedulingInput Class

Contains the input for scheduling recurring home visits, including the default address, work type configurations, recurrence series, resource assignment setting, and time zone.

## Namespace

[healthcloudext](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/apex-namespace-healthcloudext.md)

- **[RecurringVisitSchedulingInput Properties](#recurringvisitschedulinginput-properties)**

## RecurringVisitSchedulingInput Properties

The following are properties for `RecurringVisitSchedulingInput`.

- **[isAutoAssignCareResource](#isautoassigncareresource)**


    Indicates whether Field Service assigns a resource to the service appointments. When false, the service appointments are created and left unassigned. A null value behaves as true.

- **[schedulingPolicyId](#schedulingpolicyid)**


    ID of the scheduling policy for the request. This value is required. An individual series can override it.

- **[serviceTerritoryId](#serviceterritoryid)**


    ID of the service territory for the request. This value is required. An individual series can override it.

- **[timeZoneId](#timezoneid)**


    IANA time zone ID used to interpret series start dates and time slots. If this value is omitted, the running user's time zone is used.

- **[visitAddress](#visitaddress)**


    Request-level visit address. A series uses this address when the series does not specify its own address.

- **[visitRecurrenceDetails](#visitrecurrencedetails)**


    Recurring series that make up this scheduling request. Each series defines its own recurrence rule, time slots, and optional overrides.

- **[visitWorkTypes](#visitworktypes)**


    Request-level work type configurations. The request can include up to five configurations. A series can override fields for a work type.

### `isAutoAssignCareResource`

Indicates whether Field Service assigns a resource to the service appointments. When false, the service appointments are created and left unassigned. A null value behaves as true.

#### Signature

`@AuraEnabled global Boolean isAutoAssignCareResource {get; set;}`


#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_boolean.htm)

### `schedulingPolicyId`

ID of the scheduling policy for the request. This value is required. An individual series can override it.

#### Signature

`@AuraEnabled global String schedulingPolicyId {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `serviceTerritoryId`

ID of the service territory for the request. This value is required. An individual series can override it.

#### Signature

`@AuraEnabled global String serviceTerritoryId {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `timeZoneId`

IANA time zone ID used to interpret series start dates and time slots. If this value is omitted, the running user's time zone is used.

#### Signature

`@AuraEnabled global String timeZoneId {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `visitAddress`

Request-level visit address. A series uses this address when the series does not specify its own address.

#### Signature

`@AuraEnabled global healthcloudext.VisitAddress visitAddress {get; set;}`


#### Property Value

Type: [healthcloudext.VisitAddress](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/visitaddress/apex-class-healthcloudext-visitaddress.md#visitaddress-class)

### `visitRecurrenceDetails`

Recurring series that make up this scheduling request. Each series defines its own recurrence rule, time slots, and optional overrides.

#### Signature

`@AuraEnabled global List<healthcloudext.VisitRecurrenceDetails> visitRecurrenceDetails {get; set;}`


#### Property Value

Type: List\<[healthcloudext.VisitRecurrenceDetails](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/visitrecurrencedetails/apex-class-healthcloudext-visitrecurrencedetails.md#visitrecurrencedetails-class)>

### `visitWorkTypes`

Request-level work type configurations. The request can include up to five configurations. A series can override fields for a work type.

#### Signature

`@AuraEnabled global List<healthcloudext.VisitWorkType> visitWorkTypes {get; set;}`


#### Property Value

Type: List\<[healthcloudext.VisitWorkType](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/visitworktype/apex-class-healthcloudext-visitworktype.md#visitworktype-class)>
