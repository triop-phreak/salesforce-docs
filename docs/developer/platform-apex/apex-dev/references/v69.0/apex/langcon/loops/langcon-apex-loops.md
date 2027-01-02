---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 52e57b29b847fd5e96a6650dbba40ac7d38ae9d2abfb157fc3289e80eec90fe6
title: Loops
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/langcon/loops/langcon-apex-loops.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-loops.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 066b1aa9f4a3ad3f63ef14618a95e124e489d660fd1329d59ae3a5a23c3bae1d
products:
  - Salesforce Platform
---

# Loops

Apex supports five types of procedural loops.

These types of procedural loops are supported:

- [`do {`_statement_`} while` `(`_Boolean_condition_`);`](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-loops-do-while.md)
- [`while (`_Boolean_condition_`)` _statement_`;`](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-loops-while.md)
- [`for (`_initialization_`;` _Boolean_exit_condition_`;` _increment_`)` _statement_`;`](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-loops-for.md)
- [`for (`_variable_ `:` _array_or_set_`)` _statement_`;`](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-loops-for-lists.md)
- [`for (`_variable_`: [`_inline_soql_query_`])` _statement_`;`](langcon-apex-loops-for-soql.md)

All loops allow for loop control structures:

- `break;` exits the entire loop
- `continue;` skips to the next iteration of the loop

- [Do-While Loops](https://developer.salesforce.com/docs/platform/apex-dev/langcon/loops/langcon-apex-loops-do-while.md)

- [While Loops](https://developer.salesforce.com/docs/platform/apex-dev/langcon/loops/langcon-apex-loops-while.md)

- [For Loops](https://developer.salesforce.com/docs/platform/apex-dev/langcon/loops/langcon-apex-loops-for.md)
