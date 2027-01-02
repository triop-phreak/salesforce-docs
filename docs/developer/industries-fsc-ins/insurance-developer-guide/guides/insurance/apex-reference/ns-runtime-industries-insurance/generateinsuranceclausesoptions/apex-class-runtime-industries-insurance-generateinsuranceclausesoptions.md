---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9a5f4bc35dfd497e1d7af48dbee0c89b63a534fa8629f1561b6916c11db2c09d
title: GenerateInsuranceClausesOptions Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/apex-reference/ns-runtime-industries-insurance/generateinsuranceclausesoptions/apex-class-runtime-industries-insurance-generateinsuranceclausesoptions.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-class-runtime-industries-insurance-generateinsuranceclausesoptions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3d22af872f4bc22089ab2c626f7a181608a9bbc6e58a5e89b7c9507400e43870
products:
  - Insurance
---

# GenerateInsuranceClausesOptions Class

Contains options for generating insurance clauses. Use this class to control context saving, manual clause generation, and asynchronous clause generation when generating product clauses for insurance products.

## Namespace

[runtime_industries_insurance](https://developer.salesforce.com/docs/industries/insurance-developer-guide/apex-namespace-runtime-industries-insurance.md)

## Usage

Use `GenerateInsuranceClausesOptions` class when using the [Insurance Product Clause Generation](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/connect_resources_insurance_product_clauses_generate.htm) API or the [Generate Insurance Clauses](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/actions_obj_generate_insurance_clauses.htm) invocable action to generate insurance clauses so that you can control context saving and synchronous or asynchronous execution.

## Example

When calling the [Generate Insurance Clauses](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/actions_obj_generate_insurance_clauses.htm) invocable action from Apex, create a `GenerateInsuranceClausesOptions` instance and set the properties, then use it as `optionFlags`.


```apex
// Optional optionFlags for generateInsuranceClauses
if (inputs != null && inputs.containsKey('optionFlags')) {
    Map<String, Object> generateClauseOptions =
        (Map<String, Object>) inputs.get('optionFlags');
    if (generateClauseOptions != null) {
        runtime_industries_insurance.GenerateInsuranceClausesOptions generateClauseApexOptions =
            new runtime_industries_insurance.GenerateInsuranceClausesOptions();
        if (generateClauseOptions.containsKey('saveContext')) {
            apexOptions.saveContext =
                (Boolean) generateClauseOptions.get('saveContext');
        }
        if (generateClauseOptions.containsKey('generateManualClauses')) {
            apexOptions.generateManualClauses =
                (Boolean) generateClauseOptions.get('generateManualClauses');
        }
        if (generateClauseOptions.containsKey('generateClausesAsync')) {
            generateClauseApexOptions.generateClausesAsync =
                (Boolean) generateClauseOptions.get('generateClausesAsync');
        }
        action.setInvocationParameter('optionFlags', generateClauseApexOptions);
    }
}
```

-   **[GenerateInsuranceClausesOptions Constructors](#generateinsuranceclausesoptions-constructors)**  


    Learn more about the constructors that are available with the GenerateInsuranceClausesOptions class.

-   **[GenerateInsuranceClausesOptions Properties](#generateinsuranceclausesoptions-properties)**  


    Set the properties in the GenerateInsuranceClausesOptions class to generate insurance product clauses.


## GenerateInsuranceClausesOptions Constructors

Learn more about the constructors that are available with the GenerateInsuranceClausesOptions class.

The `GenerateInsuranceClausesOptions` class includes these constructors.

-   **[GenerateInsuranceClausesOptions(saveContext, generateManualClauses, generateClausesAsync)](#generateinsuranceclausesoptionssavecontext-generatemanualclauses-generateclausesasync)**  


    Creates an options instance with full control over context saving, manual clause generation, and asynchronous execution.

-   **[GenerateInsuranceClausesOptions(saveContext, generateManualClauses)](#generateinsuranceclausesoptionssavecontext-generatemanualclauses)**  


    Creates an options instance for synchronously generating insurance clauses with context and manual clause settings.

-   **[GenerateInsuranceClausesOptions()](#generateinsuranceclausesoptions)**  


    Creates an options instance with the default settings for generating insurance clauses.


### `GenerateInsuranceClausesOptions(saveContext, generateManualClauses, generateClausesAsync)`

Creates an options instance with full control over context saving, manual clause generation, and asynchronous execution.

#### Signature

`public GenerateInsuranceClausesOptions(Boolean saveContext, Boolean generateManualClauses, Boolean generateClausesAsync)`



#### Parameters

**_saveContext_**

-   Type: Boolean
-   Indicates whether to save the operation context (`true`) or not (`false`). The default value is `true`.

**_generateManualClauses_**

-   Type: Boolean
-   Indicates whether to generate manual clauses along with automated clauses (`true`) or not (`false`). The default value is `false`.

**_generateClausesAsync_**

-   Type: Boolean
-   Indicates whether to generate clauses asynchronously (`true`) or not (`false`). The default value is `false`.

### `GenerateInsuranceClausesOptions(saveContext, generateManualClauses)`

Creates an options instance for synchronously generating insurance clauses with context and manual clause settings.

#### Signature

`public GenerateInsuranceClausesOptions(Boolean saveContext, Boolean generateManualClauses)`



#### Parameters

**_saveContext_**

-   Type: Boolean
-   Indicates whether to save the operation context (`true`) or not (`false`).

**_generateManualClauses_**

-   Type: Boolean
-   Indicates whether to generate manual clauses along with automated clauses (`true`) or not (`false`).

### `GenerateInsuranceClausesOptions()`

Creates an options instance with the default settings for generating insurance clauses.

#### Signature

`public GenerateInsuranceClausesOptions()`



## GenerateInsuranceClausesOptions Properties

Set the properties in the GenerateInsuranceClausesOptions class to generate insurance product clauses.

The `GenerateInsuranceClausesOptions` class includes these properties.

-   **[generateClausesAsync](#generateclausesasync)**  


    Indicates whether clauses are generated asynchronously (true) or synchronously (false).

-   **[generateManualClauses](#generatemanualclauses)**  


    Indicates whether to generate manual clauses along with system-generated clauses (true) or not (false).

-   **[saveContext](#savecontext)**  


    Indicates whether to save the operation context (true) or not (false).


### `generateClausesAsync`

Indicates whether clauses are generated asynchronously (true) or synchronously (false).

#### Signature

`public Boolean generateClausesAsync {get; set;}`



#### Property Value

Type: Boolean

### `generateManualClauses`

Indicates whether to generate manual clauses along with system-generated clauses (true) or not (false).

#### Signature

`public Boolean generateManualClauses {get; set;}`



#### Property Value

Type: Boolean

### `saveContext`

Indicates whether to save the operation context (true) or not (false).

#### Signature

`public Boolean saveContext {get; set;}`



#### Property Value

Type: Boolean

