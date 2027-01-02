---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 76445bb15f56eaefd13595009c39ca4947abe8f4e11c2a67f20b8daad593db6d
title: While Loops
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/langcon/loops/langcon-apex-loops-while.md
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
