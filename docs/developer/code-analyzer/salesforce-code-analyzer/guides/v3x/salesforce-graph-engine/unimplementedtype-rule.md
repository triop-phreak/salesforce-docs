---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aad1da4f8b9a963fa748de8d2a8971cc466092cde06029f4fbf89658e411d00c
title: UnimplementedTypeRule (Retired)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/code-analyzer/salesforce-code-analyzer/guides/v3x/salesforce-graph-engine/unimplementedtype-rule.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-code-analyzer/guide/unimplementedtype-rule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 89b0dcdada1cfb62ad12ba2e14ebe2b9d583ecee3b173f7479757d92ffcabc08
products:
  - Salesforce Platform
---
# UnimplementedTypeRule (Retired)

UnimplementedTypeRule detects abstract classes and interfaces that are non-global and missing implementations or extensions.

## Definition

UnimplementedTypeRule is a traditional static analysis rule where a violation occurs at a point in the code where the interface or abstract class is declared. It doesn’t use sources or sinks.

## Interpreting Results

Match any violation message that you receive with this case to understand more about the violation.

### Common Case

> Extend, implement, or delete %s %s

Because this abstract class or interface has no implementations or extensions, it can’t be instantiated. It’s unnecessary and can be deleted.

## Limitations

Because UnimplementedType rule excludes `global` scoped classes from consideration, these classes are prevented from being thrown as false positives and aren’t false negatives.
