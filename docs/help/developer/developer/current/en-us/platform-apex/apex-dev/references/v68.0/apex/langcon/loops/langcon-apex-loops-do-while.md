---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 67bf328ef750eadbe5d5c021533e5d307a3e37dd67fdca0076fd9cf1636fe9df
title: Do-While Loops
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/langcon/loops/langcon-apex-loops-do-while.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-loops-do-while.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4c79541a71ee528a62b65a9d8a39126e20807e57f3f41cfdfbf4f20126f2a37b
products:
  - Salesforce Platform
---

# Do-While Loops

The Apex `do-while` loop repeatedly executes a block of code as long as a particular Boolean condition remains true. In this syntax, _code_block_ is a placeholder value. The syntax is:



```apex
do {
   code_block
} while (condition);
```

**note:** Curly braces (`{}`) are always required around a _code_block_.

As in Java, the Apex `do-while` loop does not check the Boolean condition statement until after the first loop is executed. Consequently, the code block always runs at least once.

As an example, the following code outputs the numbers 1–10 into the debug log:



```apex
Integer count = 1;

do {
    System.debug(count);
    count++;
} while (count < 11);
```
