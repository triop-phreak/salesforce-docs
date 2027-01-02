---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 60b9584210862d3b99bd0a5c70c2c943c248bbbcf2dddaa4cc1a1fb09cb1294b
title: UpdateInsuranceQuoteOptions Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/apex-reference/ns-runtime-industries-insurance/updateinsurancequoteoptions/apex-class-runtime-industries-insurance-updateinsurancequoteoptions.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-class-runtime-industries-insurance-updateinsurancequoteoptions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b8d4387d6d1beec7fd711c0d7aa3c3f30301e3bc8902a9f36581f8bc04a33bd9
products:
  - Insurance
---

# UpdateInsuranceQuoteOptions Class

Contains options for updating an existing insurance quote. Use this class to control pricing execution, configuration and qualification rules, product catalog validation, and quote persistence when updating insurance quotes.

## Namespace

[runtime_industries_insurance](https://developer.salesforce.com/docs/industries/insurance-developer-guide/apex-namespace-runtime-industries-insurance.md)

## Usage

Use the `UpdateInsuranceQuoteOptions` class when calling the [Update Insurance Quote](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/actions_obj_update_insurance_quote.htm) invocable action to update an insurance quote so that you can specify which operations to run and whether to save the updated quote.

## Example

When calling the [Update Insurance Quote](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/actions_obj_update_insurance_quote.htm) invocable action from Apex, create an `UpdateInsuranceQuoteOptions` instance, set the desired properties, and use it as `quoteOptions`.


```apex
// quoteOptions for updateInsuranceQuote
if (inputs != null && inputs.containsKey('quoteOptions')) {
    Map<String, Object> optionsFromInput =
        (Map<String, Object>) inputs.get('quoteOptions');
    if (optionsFromInput != null) {
        runtime_industries_insurance.UpdateInsuranceQuoteOptions updateQuoteOptions 
                = new runtime_industries_insurance.UpdateInsuranceQuoteOptions();
            Map<String, Object> optionsFromInput = (Map<String, Object>)quotePayload.get('quoteOptions');
            if (optionsFromInput.containsKey('executePricing')) {
                updateQuoteOptions.executePricing = (Boolean)optionsFromInput.get('executePricing');
            }
            if (optionsFromInput.containsKey('validateProductCatalog')) {            
                updateQuoteOptions.validateProductCatalog = (Boolean)optionsFromInput.get('validateProductCatalog');
            }
            if (optionsFromInput.containsKey('executeConfigurationRules')) {            
                updateQuoteOptions.executeConfigurationRules = (Boolean)optionsFromInput.get('executeConfigurationRules');
            }
            if (optionsFromInput.containsKey('executeQualificationRules')) {            
                updateQuoteOptions.executeQualificationRules = (Boolean)optionsFromInput.get('executeQualificationRules');
            }
            if (optionsFromInput.containsKey('saveQuote')) {            
                updateQuoteOptions.saveQuote = (Boolean)optionsFromInput.get('saveQuote');
            }
            action.setInvocationParameter('quoteOptions', updateQuoteOptions);
    }
}
```

-   **[UpdateInsuranceQuoteOptions Constructors](#updateinsurancequoteoptions-constructors)**  


    Learn more about the constructors that are available with the UpdateInsuranceQuoteOptions class.

-   **[UpdateInsuranceQuoteOptions Properties](#updateinsurancequoteoptions-properties)**  


    Set the properties in the UpdateInsuranceQuoteOptions class to update an insurance quote.


## UpdateInsuranceQuoteOptions Constructors

Learn more about the constructors that are available with the UpdateInsuranceQuoteOptions class.

The `UpdateInsuranceQuoteOptions` class includes these constructors.

-   **[UpdateInsuranceQuoteOptions(executePricing, executeConfigurationRules, executeQualificationRules, validateProductCatalog, saveQuote)](#updateinsurancequoteoptionsexecutepricing-executeconfigurationrules-executequalificationrules-validateproductcatalog-savequote)**  


    Creates an options instance for quote updates with explicit control over pricing, configuration and qualification rules, catalog validation, and quote saving.

-   **[UpdateInsuranceQuoteOptions()](#updateinsurancequoteoptions)**  


    Creates an options instance with the default settings for updating an insurance quote.


### `UpdateInsuranceQuoteOptions(executePricing, executeConfigurationRules, executeQualificationRules, validateProductCatalog, saveQuote)`

Creates an options instance for quote updates with explicit control over pricing, configuration and qualification rules, catalog validation, and quote saving.

#### Signature

`public UpdateInsuranceQuoteOptions(Boolean executePricing, Boolean executeConfigurationRules, Boolean executeQualificationRules, Boolean validateProductCatalog, Boolean saveQuote)`



#### Parameters

**_executePricing_**

-   Type: Boolean
-   Indicates whether to execute pricing when updating the quote (`true`) or not (`false`). The default value is `false`.

**_executeConfigurationRules_**

-   Type: Boolean
-   Indicates whether to run product configuration rules when updating the quote (`true`) or not (`false`). The default value is `false`.

**_executeQualificationRules_**

-   Type: Boolean
-   Indicates whether to run qualification rules when updating the quote (`true`) or not (`false`). The default value is `false`.

**_validateProductCatalog_**

-   Type: Boolean
-   Indicates whether to validate against the product catalog when updating the quote (`true`) or not (`false`). The default value is `false`.

**_saveQuote_**

-   Type: Boolean
-   Indicates whether to save the updated quote (`true`) or not (`false`). The default value is `false`.

### `UpdateInsuranceQuoteOptions()`

Creates an options instance with the default settings for updating an insurance quote.

#### Signature

`public UpdateInsuranceQuoteOptions()`



## UpdateInsuranceQuoteOptions Properties

Set the properties in the UpdateInsuranceQuoteOptions class to update an insurance quote.

The `UpdateInsuranceQuoteOptions` class includes these properties.

-   **[executeConfigurationRules](#executeconfigurationrules)**  


    Indicates whether to run product configuration rules when updating the quote (true) or not (false).

-   **[executePricing](#executepricing)**  


    Indicates whether to execute pricing when updating the quote (true) or not (false).

-   **[executeQualificationRules](#executequalificationrules)**  


    Indicates whether to run qualification rules when updating the quote (true) or not (false).

-   **[saveQuote](#savequote)**  


    Indicates whether to save the updated quote (true) or not (false).

-   **[validateProductCatalog](#validateproductcatalog)**  


    Indicates whether to validate against the product catalog when updating the quote (true) or not (false).


### `executeConfigurationRules`

Indicates whether to run product configuration rules when updating the quote (true) or not (false).

#### Signature

`public Boolean executeConfigurationRules {get; set;}`



#### Property Value

Type: Boolean

### `executePricing`

Indicates whether to execute pricing when updating the quote (true) or not (false).

#### Signature

`public Boolean executePricing {get; set;}`



#### Property Value

Type: Boolean

### `executeQualificationRules`

Indicates whether to run qualification rules when updating the quote (true) or not (false).

#### Signature

`public Boolean executeQualificationRules {get; set;}`



#### Property Value

Type: Boolean

### `saveQuote`

Indicates whether to save the updated quote (true) or not (false).

#### Signature

`public Boolean saveQuote {get; set;}`



#### Property Value

Type: Boolean

### `validateProductCatalog`

Indicates whether to validate against the product catalog when updating the quote (true) or not (false).

#### Signature

`public Boolean validateProductCatalog {get; set;}`



#### Property Value

Type: Boolean

