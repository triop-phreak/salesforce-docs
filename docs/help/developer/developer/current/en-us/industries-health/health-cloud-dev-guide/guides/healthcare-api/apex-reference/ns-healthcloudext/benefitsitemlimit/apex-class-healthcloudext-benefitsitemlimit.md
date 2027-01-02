---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3f2df344e968b2bcd4443961e956636626d41964f74d2d3d7314b641ef98a3fd
title: BenefitsItemLimit Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/apex-reference/ns-healthcloudext/benefitsitemlimit/apex-class-healthcloudext-benefitsitemlimit.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/apex-class-healthcloudext-benefitsitemlimit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e8ca5cd73abb4931a4693345172bf80b5eee13aeca26f1fe59f1b77d9bfe8c97
products:
  - Health
---

# BenefitsItemLimit Class

Services not covered, or expenditures required for coverage.

## Namespace

[HealthCloudExt](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/apex-namespace-healthcloudext.md)

- **[BenefitsItemLimit Properties](#benefitsitemlimit-properties)**

## BenefitsItemLimit Properties

The following are properties for `BenefitsItemLimit`.

- **[benefitCode](#benefitcode)**

* **[benefitMetricType](#benefitmetrictype)**

- **[benefitValue](#benefitvalue)**

* **[coverageLevel](#coveragelevel)**


    Defines the persons eligible for the benefit item. Possible values are EmployeeSpouse, Family, Individual.

- **[limitNotes](#limitnotes)**


    General information about the limit.

- **[networkType](#networktype)**


    Specifies whether the benefit refers to in-network providers or out-of-network providers.

- **[termType](#termtype)**


    Specifies the type of time period during which the benefit item is available. Possible values are Calendar Year, Day, Month, Year to Date. To save the `benefitValue` in the `AllowedLimit`field, set the `termType` to a value other than `Remaining`.

### `benefitCode`

#### Signature

`public String benefitCode {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `benefitMetricType`

#### Signature

`public String benefitMetricType {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `benefitValue`

#### Signature

`public String benefitValue {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `coverageLevel`

Defines the persons eligible for the benefit item. Possible values are EmployeeSpouse, Family, Individual.

#### Signature

`public String coverageLevel {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `limitNotes`

General information about the limit.

#### Signature

`public String limitNotes {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `networkType`

Specifies whether the benefit refers to in-network providers or out-of-network providers.

Possible values are:

- `In`—In-network providers
- `NA`—Not applicable
- `Out`—Out-of-network providers

#### Signature

`public String networkType {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `termType`

Specifies the type of time period during which the benefit item is available. Possible values are Calendar Year, Day, Month, Year to Date. To save the `benefitValue` in the `AllowedLimit`field, set the `termType` to a value other than `Remaining`.

#### Signature

`public String termType {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)
