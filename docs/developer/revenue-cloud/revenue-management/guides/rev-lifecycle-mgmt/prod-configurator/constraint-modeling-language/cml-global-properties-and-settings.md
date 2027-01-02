---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2bb4ee183f9115f8e1ebb14c3b5f420067287556de519bde56364b7a98afe800
title: Global Properties and Settings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/constraint-modeling-language/cml-global-properties-and-settings.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-global-properties-and-settings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a34bfee75965d0bbf43d530028053e74e5cb90b4d22b7fdc309f9547204f6638
products:
  - Revenue Cloud
---

# Global Properties and Settings

Header-level declarations define the global properties and settings for a model, including constants, properties, and external values that set up the foundation of the CML code.

Use these declarations to create reusable components and configuration settings that you can reference throughout the model.

Use properties to control how the constraint engine processes the model. Add each property at the top of the constraint model CML file.

- To extend the default domain of decimal variables, use the `maxDecimal` property. See [Default Domain for Decimal Variables](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-variable-domains-and-domain-restrictions.md#default-domain-for-decimal-variables).
- To load only the types that you declare in the constraint model and skip generating types from unmapped product data, use the `skipTypeGeneration` property. See [Skip Type Generation for Types with Many Mapped Products](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-relationships.md#skip-type-generation-for-types-with-many-mapped-products).

## Global Constants

Use global constants to define values that remain fixed throughout the model. These constants can be numeric values, strings, lists, or other supported data types. Use constants to create standardized settings or options that you can reference multiple times. See [Example 1: Use Regex Global Variable](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-cml-core-concepts.md).

In the example, `MAX_COUNT` is a global constant that is hard-coded to `100: define MAX_COUNT 100`.

Regex (regular expressions) can be used to define global constants. The generalized abstract syntax structure for regex expressions is define `<CONSTANT_NAME> "^<REGEX_PATTERN_STRING>$"`.

## Regex Pattern Components

This table lists regex components and their details.

| Regex Component | Description                                                                                                                                                                                                                                                                | Generalization                                                                |
| --------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| ^ and \$        | Anchors that ensure the pattern matches the entire string, from the beginning (^) to the end (\$).                                                                                                                                                                         | Ensures strict adherence to the required format.                              |
| ()              | Capturing Groups used to isolate portions of the matched string. You can reference the captured parts later by using $1, $2, and so on, in functions such as regexpreplace. See [String Variable Functions and Operators](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-string-variable-functions-and-operators.md). | Allows extraction of specific data fields from a string.                      |
| +               | Character Class and Quantifier that matches one or more (+) digits or characters.                                                                                                                                                                                          | Defines the permitted characters and minimum occurrences for the data fields. |
| /               | Literal Character matching the forward slash separator present in the input data.                                                                                                                                                                                          | Matches fixed delimiters in the input string.                                 |

In the example, `VOLTAGE_REGEX` is a global constant that defines a fixed regular expression pattern used for validation or parsing throughout the model define `VOLTAGE_REGEX "^([0-9]+)/([0-9]+)$"`.

For more on the usage of global properties, see [External Variables](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-external-variables.md).
