---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 295ced3e4a072d5ca7472cf5517479987213b4b0ee72cba2c8f2c9ff80805143
title: Understanding Capturing Groups
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/integration/apex-classes-pattern-and-matcher-capturing-groups.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-pattern-and-matcher-capturing-groups.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 002c644c11c23971e4bc144a2360d95d8db079c00df2bcc84f659114b6accd5e
products:
  - Salesforce Platform
---

# Understanding Capturing Groups

During a matching operation, each substring of the input string that matches the pattern is saved. These matching substrings are called _capturing groups_.

Capturing groups are numbered by counting their opening parentheses from left to right. For example, in the regular expression string `((A)(B(C)))`, there are four capturing groups:

1.  `((A)(B(C)))`
2.  `(A)`
3.  `(B(C))`
4.  `(C)`

Group zero always stands for the entire expression.

The captured input associated with a group is always the substring of the group most recently matched, that is, that was returned by one of the Matcher class match operations.

If a group is evaluated a second time using one of the match operations, its previously captured value, if any, is retained if the second evaluation fails.
