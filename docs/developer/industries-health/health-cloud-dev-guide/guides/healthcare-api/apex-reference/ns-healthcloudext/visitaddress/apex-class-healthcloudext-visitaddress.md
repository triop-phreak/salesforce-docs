---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dae36cf1ff4e4b26ccc40f822513219cb518772e3979f2751416c333afce0030
title: VisitAddress Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/apex-reference/ns-healthcloudext/visitaddress/apex-class-healthcloudext-visitaddress.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/apex-class-healthcloudext-visitaddress.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d23b69f8b72627d26913df919b2be9b0b40e9060d0f102c313b4e00368300206
products:
  - Health
---

# VisitAddress Class

Represents an address for recurring home visits.

## Namespace

[healthcloudext](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/apex-namespace-healthcloudext.md)

- **[VisitAddress Properties](#visitaddress-properties)**

## VisitAddress Properties

The following are properties for `VisitAddress`.

- **[city](#city)**


    City portion of the visit address.

- **[country](#country)**


    Country portion of the visit address.

- **[postalCode](#postalcode)**


    Postal code portion of the visit address.

- **[state](#state)**


    State or province portion of the visit address.

- **[street](#street)**


    Street portion of the visit address.

### `city`

City portion of the visit address.

#### Signature

`@AuraEnabled global String city {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `country`

Country portion of the visit address.

#### Signature

`@AuraEnabled global String country {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `postalCode`

Postal code portion of the visit address.

#### Signature

`@AuraEnabled global String postalCode {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `state`

State or province portion of the visit address.

#### Signature

`@AuraEnabled global String state {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `street`

Street portion of the visit address.

#### Signature

`@AuraEnabled global String street {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)
