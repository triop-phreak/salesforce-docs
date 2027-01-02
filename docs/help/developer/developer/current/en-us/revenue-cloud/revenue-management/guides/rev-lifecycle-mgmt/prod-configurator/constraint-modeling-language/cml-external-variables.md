---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fc4706d8a1a7aac9075e992b6b02e432575e3868ebe59a0d9fbbe7346d6dda90
title: External Variables
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/constraint-modeling-language/cml-external-variables.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-external-variables.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8cad3a765b5529236f307997d12238944afef824b0971918058d833325f3c07c
products:
  - Revenue Cloud
---

# External Variables

External variables are global Constraint Modeling Language (CML) variables defined within a virtual CML type.

See virtual in [Type Annotations](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-type-annotations.md). The values for external variables are usually set by the environment that launches the constraint solver engine. Use external variables to import runtime data from the context header (such as Quote or Sales Transaction) into the configuration model, with the contextPath annotation to denote header fields, or with tagName annotation to denote lineItem fields. See External Variable Annotations section.

If the external variable isn't mapped to any external data source, it must have a default value. Otherwise, it may remain unbound and cause errors.

Here's a basic declaration syntax.



```nolang
extern int MAX_VALUE = 9999;
extern decimal(2) threshold = 1.5;
```

## Example: Using External Variables with Context Path Annotation

In this example, the constraint engine needs access to the quote header (Sales Transaction) field, which defines the shipping location to enforce region-specific compliance requirements. The `contextPath` annotation is used to map the field (`SalesTransaction.ShippingCountry`) to an external CML variable (`ShippingCountry`).

**note:** The CML variable name can be different from the context path value.



```nolang
// External variable declaration with context path annotation
@(contextPath = "SalesTransaction.ShippingCountry")
extern string ShippingCountry; // ShippingCountry Value is pulled from the Quote/Order header
```

To use an external variable value in a table constraint, first assign the value to a local variable in the type. See [Table Constraints](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-table-constraints.md).

See the full example in [Using ContextPath and tagName annotations](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-core-concept-examples.md).

## External Variable Annotations

Here are the details of external variable annotations.

| Annotation  | Possible Value                                                                                                    | Description                                                                                                                                                                                                                                                                                                                                                                                                                  |
| ----------- | ----------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| contextPath | "SalesTransaction.\<ST_FIELD>", where the sales transaction field is pulled directly from the context definition. | References sales transaction values directly from their context definition, such as account name, sales transaction total, or address. The contextPath annotation can only be used for header fields. To create a variable linked to a SalesTransactionItem, use the tagName annotation to reference context tags on SalesTransactionItem within a type. See tagName in [Variable Annotations](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-variable-annotations.md). |
