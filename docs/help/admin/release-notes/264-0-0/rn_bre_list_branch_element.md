---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4b06bfa32b21c8051810cf81259c1e3e1c4c9d474efd890a60025b52c98ad37b
title: Use the Branch Element in Context-Aware Expression Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_bre_list_branch_element.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_bre_list_branch_element.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7967a9d2cfcddd910abc66d20ea7f5a7214e72e9caf026d72dfa059d4e35cc4c
description: In an expression set that uses a context definition, add the List Branch element to build if-then-else rule conditions directly on list data. Each incoming list item is processed by the first branch whose condition it satisfies.
products:
  - Cross Cloud
release: "264"
---
# Use the Branch Element in Context-Aware Expression Sets

In an expression set that uses a context definition, add the List Branch element to build if-then-else rule conditions directly on list data. Each incoming list item is processed by the first branch whose condition it satisfies.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions where Business Rules Engine and Context Service are enabled.

**How:** In an expression set that has a context definition, open Expression Set Builder, and drag the List Branch element from the Elements panel to the canvas. Define a condition for each If branch, and add supported elements such as calculations, lookup tables, and subexpressions within a branch.

#### See Also

- [_Salesforce Help_: Step Elements to Build Your Expression Sets](https://help.salesforce.com/s/articleView?id=ind.step_elements_in_expression_sets.htm&language=en_US)