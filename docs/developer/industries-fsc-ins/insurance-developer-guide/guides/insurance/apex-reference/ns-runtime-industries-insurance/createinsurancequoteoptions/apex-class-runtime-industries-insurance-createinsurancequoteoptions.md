---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 075968e940c9bb8c428c0f2ae7bc8bf0e76d8ea846cd0f2e294b639bb4497359
title: CreateInsuranceQuoteOptions Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/apex-reference/ns-runtime-industries-insurance/createinsurancequoteoptions/apex-class-runtime-industries-insurance-createinsurancequoteoptions.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-class-runtime-industries-insurance-createinsurancequoteoptions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b9f19d8d1ae520a8d315d27de90acd62383abe520f1bdb366bc2a74a35360ae5
products:
  - Insurance
---

# CreateInsuranceQuoteOptions Class

Contains options for creating an insurance quote. Use this class to control pricing execution, product catalog validation, configuration and qualification rules, quote persistence, and the product selling model when creating group or individual insurance quotes.

## Namespace

[runtime_industries_insurance](https://developer.salesforce.com/docs/industries/insurance-developer-guide/apex-namespace-runtime-industries-insurance.md)

## Usage

Use the `CreateInsuranceQuoteOptions` class with the [Insurance Quote (POST) ](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/connect_resources_insurance_quote.htm) API and the [Create Insurance Quote](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/actions_obj_create_quote.htm) invocable action to create an insurance quote so that you can specify which operations to run and whether to save the quote or not.

## Example

When calling the [Create Insurance Quote](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/actions_obj_create_quote.htm) invocable action from Apex, create a `CreateInsuranceQuoteOptions` instance, set the desired properties, and then use it as `quoteOptions`.


```apex
runtime_industries_insurance.CreateInsuranceQuoteOptions createQuoteOptions 
                = new runtime_industries_insurance.CreateInsuranceQuoteOptions();
            Map<String, Object> optionsFromInput = (Map<String, Object>)quotePayload.get('quoteOptions');
            if (optionsFromInput.containsKey('executePricing')) {
                createQuoteOptions.executePricing = (Boolean)optionsFromInput.get('executePricing');
            }
            if (optionsFromInput.containsKey('validateProductCatalog')) {            
                createQuoteOptions.validateProductCatalog = (Boolean)optionsFromInput.get('validateProductCatalog');
            }
            if (optionsFromInput.containsKey('executeConfigurationRules')) {            
                createQuoteOptions.executeConfigurationRules = (Boolean)optionsFromInput.get('executeConfigurationRules');
            }
            if (optionsFromInput.containsKey('executeQualificationRules')) {            
                createQuoteOptions.executeQualificationRules = (Boolean)optionsFromInput.get('executeQualificationRules');
            }
            if (optionsFromInput.containsKey('saveQuote')) {            
                createQuoteOptions.saveQuote = (Boolean)optionsFromInput.get('saveQuote');
            }
            if (optionsFromInput.containsKey('productSellingModel')) {            
                createQuoteOptions.productSellingModel = (String)optionsFromInput.get('productSellingModel');
            }
            action.setInvocationParameter('quoteOptions', createQuoteOptions);
```

-   **[CreateInsuranceQuoteOptions Constructors](#createinsurancequoteoptions-constructors)**  


    Learn more about the constructors that are available with the CreateInsuranceQuoteOptions class.

-   **[CreateInsuranceQuoteOptions Properties](#createinsurancequoteoptions-properties)**  


    Set the CreateInsuranceQuoteOptions class properties to create an insurance quote.


## CreateInsuranceQuoteOptions Constructors

Learn more about the constructors that are available with the CreateInsuranceQuoteOptions class.

The `CreateInsuranceQuoteOptions` class includes these constructors.

-   **[CreateInsuranceQuoteOptions(executePricing, validateProductCatalog, executeConfigurationRules, executeQualificationRules, saveQuote, productSellingModel)](#createinsurancequoteoptionsexecutepricing-validateproductcatalog-executeconfigurationrules-executequalificationrules-savequote-productsellingmodel)**  


    Creates an options instance for quote creation with explicit control over pricing, validation, rules execution, quote saving, and product selling model.

-   **[CreateInsuranceQuoteOptions()](#createinsurancequoteoptions)**  


    Creates an options instance with the default settings for creating an insurance quote.


### `CreateInsuranceQuoteOptions(executePricing, validateProductCatalog, executeConfigurationRules, executeQualificationRules, saveQuote, productSellingModel)`

Creates an options instance for quote creation with explicit control over pricing, validation, rules execution, quote saving, and product selling model.

#### Signature

`public CreateInsuranceQuoteOptions(Boolean executePricing, Boolean validateProductCatalog, Boolean executeConfigurationRules, Boolean executeQualificationRules, Boolean saveQuote, String productSellingModel)`



#### Parameters

**_executePricing_**

-   Type: Boolean
-   Indicates whether to execute pricing when creating the quote (`true`) or not (`false`). The default value is `false`.

**_validateProductCatalog_**

-   Type: Boolean
-   Indicates whether to validate against product catalog (`true`) or not (`false`). The default value is `false`.

**_executeConfigurationRules_**

-   Type: Boolean
-   Indicates whether to run product configuration rules (`true`) or not (`false`). The default value is `false`.

**_executeQualificationRules_**

-   Type: Boolean
-   Indicates whether to run qualification rules (`true`) or not (`false`). The default value is `false`.

**_saveQuote_**

-   Type: Boolean
-   Indicates whether to save the details after the quote is created (`true`) or not (`false`). The default value is `false`.

**_productSellingModel_**

-   Type: String
-   ID of the product selling model for the quote.

### `CreateInsuranceQuoteOptions()`

Creates an options instance with the default settings for creating an insurance quote.

#### Signature

`public CreateInsuranceQuoteOptions()`



## CreateInsuranceQuoteOptions Properties

Set the CreateInsuranceQuoteOptions class properties to create an insurance quote.

The `CreateInsuranceQuoteOptions` class includes these properties.

-   **[executeConfigurationRules](#executeconfigurationrules)**  


    Indicates whether product configuration rules are executed when creating the insurance quote (true) or not (false).

-   **[executePricing](#executepricing)**  


    Indicates whether pricing is executed when creating the insurance quote (true) or not (false).

-   **[executeQualificationRules](#executequalificationrules)**  


    Indicates whether qualification rules are executed when creating the insurance quote (true) or not (false).

-   **[productSellingModel](#productsellingmodel)**  


    Identifies the product selling model that's used for the insurance quote, for example, group or individual.

-   **[saveQuote](#savequote)**  


    Indicates whether the created quote is saved in the database (true) or not (false).

-   **[validateProductCatalog](#validateproductcatalog)**  


    Indicates whether the product catalog is validated when creating the insurance quote (true) or not (false).


### `executeConfigurationRules`

Indicates whether product configuration rules are executed when creating the insurance quote (true) or not (false).

#### Signature

`public Boolean executeConfigurationRules {get; set;}`



#### Property Value

Type: Boolean

### `executePricing`

Indicates whether pricing is executed when creating the insurance quote (true) or not (false).

#### Signature

`public Boolean executePricing {get; set;}`



#### Property Value

Type: Boolean

### `executeQualificationRules`

Indicates whether qualification rules are executed when creating the insurance quote (true) or not (false).

#### Signature

`public Boolean executeQualificationRules {get; set;}`



#### Property Value

Type: Boolean

### `productSellingModel`

Identifies the product selling model that's used for the insurance quote, for example, group or individual.

#### Signature

`public String productSellingModel {get; set;}`



#### Property Value

Type: String

### `saveQuote`

Indicates whether the created quote is saved in the database (true) or not (false).

#### Signature

`public Boolean saveQuote {get; set;}`



#### Property Value

Type: Boolean

### `validateProductCatalog`

Indicates whether the product catalog is validated when creating the insurance quote (true) or not (false).

#### Signature

`public Boolean validateProductCatalog {get; set;}`



#### Property Value

Type: Boolean

