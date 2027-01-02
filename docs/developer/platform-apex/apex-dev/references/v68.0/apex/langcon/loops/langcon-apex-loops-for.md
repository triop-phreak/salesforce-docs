---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 590477f0e46e42907678646fce12498bc345b90d37ea07e9f92b51e013bb5d2f
title: For Loops
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/langcon/loops/langcon-apex-loops-for.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-loops-for.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3c22e2695fff359535bd7dccc6d68c324f764f77a38062efdd6e1121d10d3f79
products:
  - Salesforce Platform
---

# For Loops

Apex supports three variations of the `for` loop:

- The traditional `for` loop, where _init_stmt_, _exit_condition_, _increment_stmt_, and _code_block_ are placeholder values:

  

  ```apex
  for (init_stmt; exit_condition; increment_stmt) {
      code_block
  }
  ```

- The list or set iteration `for` loop, where _variable_ must be of the same primitive or sObject type as _list_or_set_.

  

  ```apex
  for (variable : list_or_set) {
      code_block
  }
  ```

- The SOQL `for` loop:

  

  ```apex
  for (variable : [soql_query]) {
      code_block
  }
  ```

  or

  

  ```apex
  for (variable_list : [soql_query]) {
      code_block
  }
  ```

  Both _variable_ and _variable_list_ must be of the same sObject type as is returned by the _soql_query_.

**note:** Curly braces (`{}`) are required around a _code_block_ only if the block contains more than one statement.

Each is discussed further in the sections that follow.

- **[Traditional For Loops](https://developer.salesforce.com/docs/platform/apex-dev/langcon/loops/langcon-apex-loops-for-traditional.md)**

- **[List or Set Iteration for Loops](https://developer.salesforce.com/docs/platform/apex-dev/langcon/loops/langcon-apex-loops-for-lists.md)**

- **[Iterating Collections](https://developer.salesforce.com/docs/platform/apex-dev/langcon/datatypes/langcon-apex-collections-iterating.md)**
