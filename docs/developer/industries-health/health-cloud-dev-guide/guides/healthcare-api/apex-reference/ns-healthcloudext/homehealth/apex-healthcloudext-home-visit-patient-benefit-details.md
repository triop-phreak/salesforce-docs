---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 84b9ad4a800207d0b5ad82f6e9de6938bb31bc2777cbd035a7952dbdc35886d8
title: HomeVisitPatientBenefitDetails Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/apex-reference/ns-healthcloudext/homehealth/apex-healthcloudext-home-visit-patient-benefit-details.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/apex-healthcloudext-home-visit-patient-benefit-details.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ece6fd60e9d437d93c8774034ddb50a99e786352ed7b6661de33efdd2026b0ef
products:
  - Health
---

# HomeVisitPatientBenefitDetails Class

Represents the home visit details for storing benefit related data. This class is used in the Additional Benefits flow in Budget screen and Agent benefit review flow in Agentforce.

## Namespace

[healthcloudext](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/apex-namespace-healthcloudext.md)

- **[benefitId](#benefitid)**


    The ID of patient benefit.

- **[benefitEndDate](#benefitenddate)**


    The date on which the benefit ends.

- **[benefitName](#benefitname)**


    The name of the benefit.

- **[benefitStartDate](#benefitstartdate)**


    The date on which the benefit starts.

- **[catalogId](#catalogid)**


    The ID of the product catalog.

- **[catalogName](#catalogname)**


    The name of the product catalog.

- **[categoryId](#categoryid)**


    The ID of the product category.

- **[categoryName](#categoryname)**


    The name of the product category.

- **[coverageBenefitId](#coveragebenefitid)**


    The ID of the coverage benefit.

- **[coverageBenefitItemId](#coveragebenefititemid)**


    The ID of the coverage Benefit Item.

- **[coverageBenefitItemLimitId](#coveragebenefititemlimitid)**


    The ID of the coverage benefit item limit.

- **[isExistingBenefit](#isexistingbenefit)**


    Indicates if the benefit ID is present in the system.

- **[memberPlanId](#memberplanid)**


    The ID of the member plan.

- **[memberPlanName](#memberplanname)**


    The name of the member plan.

- **[productId](#productid)**


    The ID of the product.

- **[productName](#productname)**


    The name of the product.

- **[unitCount](#unitcount)**


    The count of the benefit item.

- **[unitPrice](#unitprice)**


    The price of the benefit.

## `benefitId`

The ID of patient benefit.

### Signature

`global String benefitId {get; set;}`


### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

## `benefitEndDate`

The date on which the benefit ends.

### Signature

`global String benefitEndDate {get; set;}`


### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

## `benefitName`

The name of the benefit.

### Signature

`global String benefitName {get; set;}`


### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

## `benefitStartDate`

The date on which the benefit starts.

### Signature

`global String benefitStartDate {get; set;}`


### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

## `catalogId`

The ID of the product catalog.

### Signature

`global String catalogId {get; set;}`


### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

## `catalogName`

The name of the product catalog.

### Signature

`global String catalogName {get; set;}`


### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

## `categoryId`

The ID of the product category.

### Signature

`global String categoryId {get; set;}`


### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

## `categoryName`

The name of the product category.

### Signature

`global String categoryName {get; set;}`


### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

## `coverageBenefitId`

The ID of the coverage benefit.

### Signature

`global String coverageBenefitId {get; set;}`


### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

## `coverageBenefitItemId`

The ID of the coverage Benefit Item.

### Signature

`global String coverageBenefitItemId {get; set;}`


### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

## `coverageBenefitItemLimitId`

The ID of the coverage benefit item limit.

### Signature

`global String coverageBenefitItemLimitId {get; set;}`


### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

## `isExistingBenefit`

Indicates if the benefit ID is present in the system.

### Signature

`global Boolean isExistingBenefit {get; set;}`


### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_boolean.htm)

## `memberPlanId`

The ID of the member plan.

### Signature

`global String memberPlanId {get; set;}`


### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

## `memberPlanName`

The name of the member plan.

### Signature

`global String memberPlanName {get; set;}`


### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

## `productId`

The ID of the product.

### Signature

`global String productId {get; set;}`


### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

## `productName`

The name of the product.

### Signature

`global String productName {get; set;}`


### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

## `unitCount`

The count of the benefit item.

### Signature

`global Decimal unitCount {get; set;}`


### Property Value

Type: [Decimal](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_decimal.htm)

## `unitPrice`

The price of the benefit.

### Signature

`global Decimal unitPrice {get; set;}`


### Property Value

Type: [Decimal](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_decimal.htm)
