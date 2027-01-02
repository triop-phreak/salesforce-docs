---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: be150f59c813f8acb1e30ad49e04c250704e1c98c45f7e0d6ebd4b4b2a65409a
title: Constants
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/langcon/langcon-apex-constants.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-constants.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c8f64038b91149e3c49939c0eeff45487cc365e309731aa69f19970bae84aff8
products:
  - Salesforce Platform
---

# Constants

Apex constants are variables whose values don’t change after being initialized once. Constants can be defined using the `final` keyword.

The `final` keyword means that the variable can be assigned at most once, either in the declaration itself, or with a static initializer method if the constant is defined in a class. This example declares two constants. The first is initialized in the declaration statement. The second is assigned a value in a static block by calling a static method.



```apex
public with sharing class myCls {
   static final Integer PRIVATE_INT_CONST = 200;
   static final Integer PRIVATE_INT_CONST2;

   public static Integer calculate() {
       return 2 + 7;
   }

   static {
       PRIVATE_INT_CONST2 = calculate();
   }
}
```

For more information, see [Using the `final` Keyword](https://developer.salesforce.com/docs/platform/apex-dev/references/classes/apex-classes-keywords-final.md).
