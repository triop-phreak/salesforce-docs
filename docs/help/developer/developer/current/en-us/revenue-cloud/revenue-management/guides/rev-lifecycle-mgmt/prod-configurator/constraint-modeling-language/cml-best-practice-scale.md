---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c47f7a32785493238b3825ad6275e844dfcee93932a8095f42ae71a21aee78f5
title: "Decimals and Doubles: Consider the Impact of Scale on Performance"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/constraint-modeling-language/cml-best-practice-scale.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-best-practice-scale.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f98ad371bb8d352e598b881a2bfb55f7c70e9a6cd94101d617252f8848388742
products:
  - Revenue Cloud
---

# Decimals and Doubles: Consider the Impact of Scale on Performance

Scale is the number of digits that follow the decimal point in a decimal or double. Consider its impact on performance before using decimals and doubles in expressions.

In a decimal or double, scale is the number of digits that follow the decimal point. Using decimals and doubles in expressions can cause performance problems due to the number of permutations.

In this example, myNumber is a double with a scale of 2. The value can be 0.00, 0.01, 0.02, all the way up to 2.99, which can impact constraint engine performance:


```nolang
double(2) myNumber = [0..3];
```

In this example, myNumber is an integer. The value can only be 0, 1, 2 or 3, which has less impact on constraint engine performance:


```nolang
int myNumber = [0..3];
```

