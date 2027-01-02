---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fb0780066d5a16c75ec1c84b563788430515c98d91eaa3f8dc7f48a94f1e71aa
title: BenefitsItem Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/apex-reference/ns-healthcloudext/benefitsitem/apex-class-healthcloudext-benefitsitem.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/apex-class-healthcloudext-benefitsitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2074b40cc012dd47dcb622a1dafb32f491f6a1fc5dc8c9588c67a4438c6b5a32
products:
  - Health
---

# BenefitsItem Class

Specific service covered by the insurance plan.

## Namespace

[HealthCloudExt](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/apex-namespace-healthcloudext.md)

- **[BenefitsItem Properties](#benefitsitem-properties)**

## BenefitsItem Properties

The following are properties for `BenefitsItem`.

- **[benefitsCategory](#benefitscategory)**


    Name of the category this benefit is in.

- **[benefitsItemLimit](#benefitsitemlimit)**

* **[inPlanNetworkIndicator](#inplannetworkindicator)**


    Indicates whether the benefit is available only in-network (true) or both in-network and out-of-network (false). The default value is 'false'.

- **[notes](#notes)**


    Description of the coverage for non-preferred providers.

- **[serviceType](#servicetype)**


    The type of service this plan benefit item provides.

- **[serviceTypeCode](#servicetypecode)**


    The code for the type of service this plan benefit item provides.

### `benefitsCategory`

Name of the category this benefit is in.

#### Signature

`public String benefitsCategory {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `benefitsItemLimit`

#### Signature

`public List<healthcloudext.BenefitsItemLimit> benefitsItemLimit {get; set;}`


#### Property Value

Type: List\<healthcloudext.BenefitsItemLimit>

### `inPlanNetworkIndicator`

Indicates whether the benefit is available only in-network (true) or both in-network and out-of-network (false). The default value is 'false'.

#### Signature

`public Boolean inPlanNetworkIndicator {get; set;}`


#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_boolean.htm)

### `notes`

Description of the coverage for non-preferred providers.

#### Signature

`public String notes {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `serviceType`

The type of service this plan benefit item provides.

#### Signature

`public String serviceType {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `serviceTypeCode`

The code for the type of service this plan benefit item provides.

#### Signature

`public String serviceTypeCode {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)
