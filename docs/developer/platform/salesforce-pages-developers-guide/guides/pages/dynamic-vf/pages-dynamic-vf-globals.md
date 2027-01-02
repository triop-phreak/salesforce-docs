---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 90bec550bb022b60a39ba3e717c769a451c43d1b5915fd6cd4bff4a683276e4e
title: Dynamic References to Global Variables
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/pages/dynamic-vf/pages-dynamic-vf-globals.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-dynamic-vf-globals.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d324433c70750998aa50e1d35c04def51f8d90111b17451a815b077b1aa6eeef
products:
  - Salesforce Platform
---

# Dynamic References to Global Variables

Visualforce pages can use dynamic bindings to reference global variables in their markup. Global variables allow you to access information about the current user, your organization, and schema details about your data. The list of global variables is available in the [Global Variables, Functions, and Expression Operators appendix](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/variables/pages-variables.md).

Referencing a global variable is the same as referencing sObjects and Apex classes—you use the same basic pattern, where _reference_ is a global variable:

```visualforce
reference[expression]
```

**See Also**  


-   [Global Variables](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/variables/pages-variables-global.md)

