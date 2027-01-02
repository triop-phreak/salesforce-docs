---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9b73b2b24cf6a17b60bedbaa08aa6aee4f9d55b316f580a1ec046393f5e794c4
title: "Variable Domains: Keep Domains as Small as Possible"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/constraint-modeling-language/cml-best-practice-domains.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-best-practice-domains.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e4c538231134945911e6ce6d34b9b5c26408b0e16b32c12e96d715c1f55c5352
products:
  - Revenue Cloud
---

# Variable Domains: Keep Domains as Small as Possible

A variable domain is the set of all possible values that the variable can take. Keep domains as small as possible to reduce the combinations that the constraint engine tests.

A variable domain is the set of all possible values that the variable can take. In this example, the variable color has a domain with three values:


```nolang
string color = ["Red", "Yellow", "Green"];
```

The larger the domain, the more possible values for the variable, which means more combinations for the engine to test. A large domain can impact performance and lead to slower searches, errors, or unexpected behaviors.

