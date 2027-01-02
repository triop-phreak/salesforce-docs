---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d6bfd0145d6b4c8c751bcbb9fe7aa206ff813e3cac68dccd16ff69f06483bcee
title: BenefitsVerificationResponse Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/apex-reference/ns-healthcloudext/benefitsverificationresponse/apex-class-healthcloudext-benefitsverificationresponse.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/apex-class-healthcloudext-benefitsverificationresponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c28d0fb3143bfec22ad56df7e0c51e5194e7b93e500e569fa2724dc08c1dbe4d
products:
  - Health
---

# BenefitsVerificationResponse Class

Response for verification of benefits.

## Namespace

[HealthCloudExt](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/apex-namespace-healthcloudext.md)

- **[BenefitsVerificationResponse Properties](#benefitsverificationresponse-properties)**

## BenefitsVerificationResponse Properties

The following are properties for `BenefitsVerificationResponse`.

- **[benefitPeriodEndDate](#benefitperiodenddate)**


    Last day of the coverage benefit period.

- **[benefitPeriodStartDate](#benefitperiodstartdate)**


    First day of the coverage benefit period.

- **[benefitsItem](#benefitsitem)**


    Specific service covered by the insurance plan.

- **[benefitsRequestId](#benefitsrequestid)**


    Identifies the benefit verification request that this message responds to.

- **[errorResponse](#errorresponse)**


    Use to respond with an error indication following errors such as request-forbidden responses, custom validation errors, or expired API tokens.

- **[groupNumber](#groupnumber)**

* **[isCoverageActive](#iscoverageactive)**


    Indicates whether the coverage benefit is currently in force.

- **[jsonResponse](#jsonresponse)**


    Full JSON response from external system.

- **[memberNumber](#membernumber)**

### `benefitPeriodEndDate`

Last day of the coverage benefit period.

#### Signature

`public String benefitPeriodEndDate {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `benefitPeriodStartDate`

First day of the coverage benefit period.

#### Signature

`public String benefitPeriodStartDate {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `benefitsItem`

Specific service covered by the insurance plan.

#### Signature

`public List<healthcloudext.BenefitsItem> benefitsItem {get; set;}`


#### Property Value

Type: List\<healthcloudext.BenefitsItem>

### `benefitsRequestId`

Identifies the benefit verification request that this message responds to.

#### Signature

`public String benefitsRequestId {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `errorResponse`

Use to respond with an error indication following errors such as request-forbidden responses, custom validation errors, or expired API tokens.

#### Signature

`public String errorResponse {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `groupNumber`

#### Signature

`public String groupNumber {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `isCoverageActive`

Indicates whether the coverage benefit is currently in force.

#### Signature

`public Boolean isCoverageActive {get; set;}`


#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_boolean.htm)

### `jsonResponse`

Full JSON response from external system.

#### Signature

`public String jsonResponse {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `memberNumber`

#### Signature

`public String memberNumber {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)
