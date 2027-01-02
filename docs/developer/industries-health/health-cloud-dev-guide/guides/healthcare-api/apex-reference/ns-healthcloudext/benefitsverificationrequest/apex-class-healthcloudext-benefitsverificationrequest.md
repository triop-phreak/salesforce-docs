---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5e283fd939bcf6d2978cffcd21072c9db37c891d3e42d7fc2b5e0bb6e5040dc6
title: BenefitsVerificationRequest Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/apex-reference/ns-healthcloudext/benefitsverificationrequest/apex-class-healthcloudext-benefitsverificationrequest.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/apex-class-healthcloudext-benefitsverificationrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e083706af0f3c671e1e50e13f753adb2119be81b70e5ce20f1f4ad5757a01e54
products:
  - Health
---

# BenefitsVerificationRequest Class

Request for verification of benefits.

## Namespace

[HealthCloudExt](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/apex-namespace-healthcloudext.md)

- **[BenefitsVerificationRequest Properties](#benefitsverificationrequest-properties)**

## BenefitsVerificationRequest Properties

The following are properties for `BenefitsVerificationRequest`.

- **[benefitsRequestId](#benefitsrequestid)**


    Identifies the associated case.

- **[encounterDate](#encounterdate)**

* **[groupNumber](#groupnumber)**

- **[memberAccountId](#memberaccountid)**

* **[memberNumber](#membernumber)**

- **[payerId](#payerid)**

* **[providerNpi](#providernpi)**


    Default National Provider Identifier to be used in the benefits verification request.

- **[providerOrganizationName](#providerorganizationname)**


    Specifies the organization name to use for the benefits verification request service.

- **[providerType](#providertype)**

* **[serviceTypeCodes](#servicetypecodes)**


    Represents the code of the service type to be performed.

### `benefitsRequestId`

Identifies the associated case.

#### Signature

`public String benefitsRequestId {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `encounterDate`

#### Signature

`public String encounterDate {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `groupNumber`

#### Signature

`public String groupNumber {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `memberAccountId`

#### Signature

`public String memberAccountId {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `memberNumber`

#### Signature

`public String memberNumber {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `payerId`

#### Signature

`public String payerId {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `providerNpi`

Default National Provider Identifier to be used in the benefits verification request.

#### Signature

`public String providerNpi {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `providerOrganizationName`

Specifies the organization name to use for the benefits verification request service.

#### Signature

`public String providerOrganizationName {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `providerType`

#### Signature

`public String providerType {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `serviceTypeCodes`

Represents the code of the service type to be performed.

#### Signature

`public List<String> serviceTypeCodes {get; set;}`


#### Property Value

Type: List\<String>
