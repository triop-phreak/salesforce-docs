---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b882dc333c1d529676578ff4a592a2502e53f5190e2a9d293a6283cda385ea17
title: AddEligibleInsuranceClausesOptions Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/apex-reference/ns-runtime-industries-insurance/addeligibleinsuranceclausesoptions/apex-class-runtime-industries-insurance-addeligibleinsuranceclausesoptions.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-class-runtime-industries-insurance-addeligibleinsuranceclausesoptions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d4b886ab293012ee49783de02fc065b295084d7cfcb3593aef13b2b0cfab578b
products:
  - Insurance
---

# AddEligibleInsuranceClausesOptions Class

Contains options for adding eligible product clauses to an insurance product. Use this class when configuring which clauses, such as exclusions or coverage terms, are available for selection on an insurance product.

## Namespace

[runtime_industries_insurance](https://developer.salesforce.com/docs/industries/insurance-developer-guide/apex-namespace-runtime-industries-insurance.md)

## Usage

Use the `AddEligibleInsuranceClausesOptions` class with the [Add Eligible Insurance Clauses](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/actions_obj_add_eligible_insurance_clauses.htm) invocable action to add eligible insurance clauses.

## Example

When calling the [Add Eligible Insurance Clauses](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/actions_obj_add_eligible_insurance_clauses.htm) invocable action from Apex, create an `AddEligibleInsuranceClausesOptions` instance and set the properties, then use it as `addClauseOptions`.


```apex
// Optional optionFlags for addEligibleInsuranceClauses
if (inputs != null && inputs.containsKey('optionFlags')) {
    Map<String, Object> addClauseOptions =
        (Map<String, Object>) inputs.get('optionFlags');
    if (addClauseOptions != null) {
        runtime_industries_insurance.AddEligibleInsuranceClausesOptions addClauseApexOptions =
            new runtime_industries_insurance.AddEligibleInsuranceClausesOptions();
        if (addClauseOptions.containsKey('saveContext')) {
            addClauseApexOptions.saveContext =
                (Boolean) addClauseOptions.get('saveContext');
        }
        action.setInvocationParameter('addClauseOptions', addClauseApexOptions);
    }
}
```

-   **[AddEligibleInsuranceClausesOptions Constructors](#addeligibleinsuranceclausesoptions-constructors)**  


    Learn more about the constructors that are available with the AddEligibleInsuranceClausesOptions class.

-   **[AddEligibleInsuranceClausesOptions Properties](#addeligibleinsuranceclausesoptions-properties)**  


    Set the AddEligibleInsuranceClausesOptions class property to save the context of a quote.


## AddEligibleInsuranceClausesOptions Constructors

Learn more about the constructors that are available with the AddEligibleInsuranceClausesOptions class.

The `AddEligibleInsuranceClausesOptions` class includes these constructors.

-   **[AddEligibleInsuranceClausesOptions(saveContext)](#addeligibleinsuranceclausesoptionssavecontext)**  


    Creates an options instance with the specified context-saving behavior for adding eligible insurance clauses.

-   **[AddEligibleInsuranceClausesOptions()](#addeligibleinsuranceclausesoptions)**  


    Creates an options instance with default settings for adding eligible insurance clauses. Context is not saved by default.


### `AddEligibleInsuranceClausesOptions(saveContext)`

Creates an options instance with the specified context-saving behavior for adding eligible insurance clauses.

#### Signature

`public AddEligibleInsuranceClausesOptions(Boolean saveContext)`



#### Parameters

**_saveContext_**

-   **Type**: Boolean
-   Indicates whether to save the operation context when adding eligible insurance clauses (`true`) or not (`false`).
-   The default value is `true`.

### `AddEligibleInsuranceClausesOptions()`

Creates an options instance with default settings for adding eligible insurance clauses. Context is not saved by default.

#### Signature

`public AddEligibleInsuranceClausesOptions()`



## AddEligibleInsuranceClausesOptions Properties

Set the AddEligibleInsuranceClausesOptions class property to save the context of a quote.

The `AddEligibleInsuranceClausesOptions` class includes this property.

-   **[saveContext](#savecontext)**  


    Indicates whether to save the operation context when adding eligible insurance clauses (true) or not (false).


### `saveContext`

Indicates whether to save the operation context when adding eligible insurance clauses (true) or not (false).

#### Signature

`public Boolean saveContext {get; set;}`



#### Property Value

Type: Boolean

