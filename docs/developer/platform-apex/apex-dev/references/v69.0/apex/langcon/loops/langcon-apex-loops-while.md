---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e919e2bb6eb045f0e80cf125665d4f57de3c7d27b2064721d3cbce6e8dc92d17
title: While Loops
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/langcon/loops/langcon-apex-loops-while.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-loops-while.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 272d4cab3b84ac35fba3c17786662644593868198aeec6aaa16a08cddf56324e
products:
  - Salesforce Platform
---

# While Loops

The Apex `while` loop repeatedly executes a block of code as long as a particular Boolean condition remains true. In this syntax, _code_block_ is a placeholder value. The syntax is:



```apex
while (condition) {
    code_block
}
```

**note:** Curly braces (`{}`) are required around a _code_block_ only if the block contains more than one statement.

Unlike `do-while`, the `while` loop checks the Boolean condition statement before the first loop is executed. Consequently, it is possible for the code block to never execute.

As an example, the following code outputs the numbers 1 - 10 into the debug log:



```apex
Integer count = 1;

while (count < 11) {
    System.debug(count);
    count++;
}
```
