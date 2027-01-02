---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 847eaa9b6791e896753e815b64751b44ebcc50de7d3ef5ceea9d3427ccd7e1c6
title: "Calculating Values: Put Calculations Inside of Constraints"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/constraint-modeling-language/cml-best-practice-calculations.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-best-practice-calculations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5340ac896b9e9f45b7e18d7d4888fcde36e8fec51ae929fad84c0e9a26d6ff47
products:
  - Revenue Cloud
---

# Calculating Values: Put Calculations Inside of Constraints

To calculate a value, put the calculation inside of a constraint instead of in an inline expression.

To calculate a value, put the calculation inside of a constraint, instead of in an inline expression.

For example, to calculate area, use this constraint:


```nolang
constraint(area == length * width)
```

Avoid this example, which calculates the area with an inline expression, and can impact performance:


```nolang
area = length * width.
```

