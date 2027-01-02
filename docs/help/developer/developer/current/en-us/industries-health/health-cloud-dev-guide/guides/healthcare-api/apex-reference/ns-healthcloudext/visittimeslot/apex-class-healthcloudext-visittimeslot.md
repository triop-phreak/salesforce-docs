---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3b1be7ebf3027761c53559726da5b89e2247e28c3fcd20f8ba4c9eb8f8ab6e9a
title: VisitTimeSlot Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/apex-reference/ns-healthcloudext/visittimeslot/apex-class-healthcloudext-visittimeslot.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/apex-class-healthcloudext-visittimeslot.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bac7f5583ac179a73b5ca8f1c9edd9cb30f124e767b1fe272ebd95a1e75ff497
products:
  - Health
---

# VisitTimeSlot Class

Represents a time slot within a day for recurring home visits.

## Namespace

[healthcloudext](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/apex-namespace-healthcloudext.md)

- **[VisitTimeSlot Properties](#visittimeslot-properties)**

## VisitTimeSlot Properties

The following are properties for `VisitTimeSlot`.

- **[slotEndTime](#slotendtime)**


    End time of the slot, in HH:mm or HH:mm:ss local time.

- **[slotOrder](#slotorder)**


    Zero-based position of this time slot among the day's slots.

- **[slotStartTime](#slotstarttime)**


    Start time of the slot, in HH:mm or HH:mm:ss local time.

### `slotEndTime`

End time of the slot, in HH:mm or HH:mm:ss local time.

#### Signature

`@AuraEnabled global String slotEndTime {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `slotOrder`

Zero-based position of this time slot among the day's slots.

#### Signature

`@AuraEnabled global Integer slotOrder {get; set;}`


#### Property Value

Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm)

### `slotStartTime`

Start time of the slot, in HH:mm or HH:mm:ss local time.

#### Signature

`@AuraEnabled global String slotStartTime {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)
