---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e983de3946071f4b3295bc7bade9621c141954105cc6aae331fb6f6bc7d53733
title: List or Set Iteration for Loops
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/langcon/loops/langcon-apex-loops-for-lists.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-loops-for-lists.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d2715248ad21fc50d3184708015623cf77e06b1a97df2d07cf85d6499b3d0ae4
products:
  - Salesforce Platform
---

# List or Set Iteration for Loops

The list or set iteration `for` loop iterates over all the elements in a list or set. In this _syntax_, _variable_, _list_or_set_, and _code_block_ are placeholder values. The syntax is:



```apex
for (variable : list_or_set) {
    code_block
}
```

where _variable_ must be of the same primitive or sObject type as _list_or_set_.

When executing this type of `for` loop, the Apex runtime engine assigns _variable_ to each element in _list_or_set_ and runs the _code_block_ for each value.

For example, the following code outputs the numbers 1 - 10 to the debug log:



```apex
Integer[] myInts = new Integer[]{1, 2, 3, 4, 5, 6, 7, 8, 9, 10};

for (Integer i : myInts) {
    System.debug(i);
}
```
