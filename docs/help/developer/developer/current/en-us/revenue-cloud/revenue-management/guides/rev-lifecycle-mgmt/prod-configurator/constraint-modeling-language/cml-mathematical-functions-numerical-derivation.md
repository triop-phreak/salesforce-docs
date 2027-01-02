---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d7bdacea13535816a816c21cbe721fe27def078d0de7221f49d869757724493e
title: Mathematical Functions (Numerical Derivation)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/constraint-modeling-language/cml-mathematical-functions-numerical-derivation.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-mathematical-functions-numerical-derivation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cce2a0b9c078d7fbc63d34ef394741d9c5567f58b640b3a0efd4f5e0e32d0897
products:
  - Revenue Cloud
---

# Mathematical Functions (Numerical Derivation)

Mathematical functions and operators are used to calculate derived values based on arithmetic relationships between variables.

|Function/Operator|Purpose|CML Keyword/Operator [Source]|
|-----------------|-------|-----------------------------|
|Arithmetic Operators|Perform standard arithmetic: addition (+), subtraction (-), multiplication (\*), division (/), modulo (% or mod), and power (^).|`+, -, *, /, %, ^`|
|ceil()|Returns the smallest integer greater than or equal to the argument (rounds up).|`ceil`|

## Usage Example


```nolang
surgeLoadKW == requiredKW * 1.25);
ceil(totalItems / itemsPerCrate)

```

See [Arithmetic Calculations and Functions](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-core-concept-examples.md) and examples [here](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-business-centric-cml-guidelines-quantity-and-aggregation-fun.md).

