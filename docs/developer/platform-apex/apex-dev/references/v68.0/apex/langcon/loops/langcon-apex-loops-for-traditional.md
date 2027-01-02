---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 976f06fbc0b9991921378adbbfdf575198c970b96660efd314193a2f41c987d9
title: Traditional For Loops
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/langcon/loops/langcon-apex-loops-for-traditional.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-loops-for-traditional.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9c33e2ba938857b75f1b8840da5e52dc04ab0ee2d6197b1c38e2f1ebe7f6aaa6
products:
  - Salesforce Platform
---

# Traditional For Loops

The traditional `for` loop in Apex corresponds to the traditional syntax used in Java and other languages. In this syntax, _init_stmt_, _exit_condition_, _increment_stmt_, and _code_block_ are placeholder values. The syntax is:



```apex
for (init_stmt; exit_condition; increment_stmt) {
    code_block
}
```

When executing this type of `for` loop, the Apex runtime engine performs the following steps, in order:

1.  Execute the _init_stmt_ component of the loop. Note that multiple variables can be declared and/or initialized in this statement, separated by commas.
2.  Perform the _exit_condition_ check. If true, the loop continues. If false, the loop exits.
3.  Execute the _code_block_.
4.  Execute the _increment_stmt_ statement.
5.  Return to Step 2.

As an example, the following code outputs the numbers 1–10 into the debug log. Note that an additional initialization variable, `j`, is included to demonstrate the syntax:



```apex
for (Integer i = 0, j = 0; i < 10; i++) {
    System.debug(i+1);
}
```
