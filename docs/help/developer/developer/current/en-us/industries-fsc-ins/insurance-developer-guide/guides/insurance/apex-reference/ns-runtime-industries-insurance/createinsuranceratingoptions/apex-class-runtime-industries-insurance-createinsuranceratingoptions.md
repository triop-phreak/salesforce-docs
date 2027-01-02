---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c09e405576afe60030ac1b310d23d9708d4bbd31b7d19e9956f1acb2c30f0359
title: CreateInsuranceRatingOptions Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/apex-reference/ns-runtime-industries-insurance/createinsuranceratingoptions/apex-class-runtime-industries-insurance-createinsuranceratingoptions.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-class-runtime-industries-insurance-createinsuranceratingoptions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7fbb73d52c3272be24b36b03c2c7bf708f8cb48ca7aa9cb050e06a17ee5496c4
products:
  - Insurance
---

# CreateInsuranceRatingOptions Class

Contains options for creating an insurance rating. Use this class to control pricing execution, configuration rules, and the response data, such as context JSON, product details, rating results, when running a rating operation.

## Namespace

[runtime_industries_insurance](https://developer.salesforce.com/docs/industries/insurance-developer-guide/apex-namespace-runtime-industries-insurance.md)

## Usage

Use the `CreateInsuranceRatingOptions` class when using the [Create Insurance Rating](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/actions_obj_create_insurance_rating.htm) invocable action to create an insurance rating so that you can specify which operations to run and what response data to include.

## Example

Create a `CreateInsuranceRatingOptions` instance and set properties, then use it (or a serialized map) as `ratingOptions` when calling the [Create Insurance Rating](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/actions_obj_create_insurance_rating.htm) invocable action from Apex.


```apex
// Build rating options for createInsuranceRating
runtime_industries_insurance.CreateInsuranceRatingOptions ratingOptions =
    new runtime_industries_insurance.CreateInsuranceRatingOptions(
        true,   // executePricing
        true,   // executeConfigurationRules
        false,  // returnContextJSON
        true,   // returnProductDetails
        true    // returnRatingResults
    );
// Pass ratingOptions when invoking the createInsuranceRating action
action.setInvocationParameter('ratingOptions', ratingOptions);
```

-   **[CreateInsuranceRatingOptions Constructors](#createinsuranceratingoptions-constructors)**  


    Learn more about the constructors that are available with the CreateInsuranceRatingOptions class.

-   **[CreateInsuranceRatingOptions Properties](#createinsuranceratingoptions-properties)**  


    Set the properties in the CreateInsuranceRatingOptions class to create insurance ratings.


## CreateInsuranceRatingOptions Constructors

Learn more about the constructors that are available with the CreateInsuranceRatingOptions class.

The `CreateInsuranceRatingOptions` class includes these constructors.

-   **[CreateInsuranceRatingOptions(executePricing, executeConfigurationRules, returnContextJSON, returnProductDetails, returnRatingResults)](#createinsuranceratingoptionsexecutepricing-executeconfigurationrules-returncontextjson-returnproductdetails-returnratingresults)**  


    Creates an options instance for rating with explicit control over pricing, configuration rules, and which data is returned in the response.

-   **[CreateInsuranceRatingOptions()](#createinsuranceratingoptions)**  


    Creates an options instance with the default settings for creating an insurance rating.


### `CreateInsuranceRatingOptions(executePricing, executeConfigurationRules, returnContextJSON, returnProductDetails, returnRatingResults)`

Creates an options instance for rating with explicit control over pricing, configuration rules, and which data is returned in the response.

#### Signature

`public CreateInsuranceRatingOptions(Boolean executePricing, Boolean executeConfigurationRules, Boolean returnContextJSON, Boolean returnProductDetails, Boolean returnRatingResults)`



#### Parameters

**_executePricing_**

-   Type: Boolean
-   Indicates whether to execute pricing for the rating (`true`) or not (`false`). The default value is `true`.

**_executeConfigurationRules_**

-   Type: Boolean
-   Indicates whether to run product configuration rules (`true`) or not (`false`). The default value is `false`.

**_returnContextJSON_**

-   Type: Boolean
-   Indicates whether to include context as JSON in the response (`true`) or not (`false`). The default value is `false`.

**_returnProductDetails_**

-   Type: Boolean
-   Indicates whether to include product details in the response (`true`) or not (`false`). The default value is `false`.

**_returnRatingResults_**

-   Type: Boolean
-   Indicates whether to include rating results in the response (`true`) or not (`false`). The default value is `false`.

### `CreateInsuranceRatingOptions()`

Creates an options instance with the default settings for creating an insurance rating.

#### Signature

`public CreateInsuranceRatingOptions()`



## CreateInsuranceRatingOptions Properties

Set the properties in the CreateInsuranceRatingOptions class to create insurance ratings.

The following are properties for `CreateInsuranceRatingOptions`.

-   **[executeConfigurationRules](#executeconfigurationrules)**  


    Indicates whether to run product configuration rules (true) or not (false).

-   **[executePricing](#executepricing)**  


    Indicates whether to execute pricing for the rating (true) or not (false).

-   **[returnContextJSON](#returncontextjson)**  


    Indicates whether to include context as JSON in the response (true) or not (false).

-   **[returnProductDetails](#returnproductdetails)**  


    Indicates whether to include product details in the response (true) or not (false).

-   **[returnRatingResults](#returnratingresults)**  


    Indicates whether to include rating results in the response (true) or not (false).


### `executeConfigurationRules`

Indicates whether to run product configuration rules (true) or not (false).

#### Signature

`public Boolean executeConfigurationRules {get; set;}`



#### Property Value

Type: Boolean

### `executePricing`

Indicates whether to execute pricing for the rating (true) or not (false).

#### Signature

`public Boolean executePricing {get; set;}`



#### Property Value

Type: Boolean

### `returnContextJSON`

Indicates whether to include context as JSON in the response (true) or not (false).

#### Signature

`public Boolean returnContextJSON {get; set;}`



#### Property Value

Type: Boolean

### `returnProductDetails`

Indicates whether to include product details in the response (true) or not (false).

#### Signature

`public Boolean returnProductDetails {get; set;}`



#### Property Value

Type: Boolean

### `returnRatingResults`

Indicates whether to include rating results in the response (true) or not (false).

#### Signature

`public Boolean returnRatingResults {get; set;}`



#### Property Value

Type: Boolean

