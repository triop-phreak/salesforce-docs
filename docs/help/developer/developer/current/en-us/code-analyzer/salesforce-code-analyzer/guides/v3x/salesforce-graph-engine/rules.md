---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4997ffafc45a291f6eaea08dd214d544be72ef623c039cce7d7951faf0a7f991
title: Salesforce Graph Engine Rules (Retired)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/code-analyzer/salesforce-code-analyzer/guides/v3x/salesforce-graph-engine/rules.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-code-analyzer/guide/rules.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 61eb77ae10cc48d9a40cf9abd4c5eb255b1ba86f46b4e52d72ca6f054e448490
products:
  - Salesforce Platform
---
# Salesforce Graph Engine Rules (Retired)

Salesforce Graph Engine includes path-based and data-flow analysis rules.

| Rule                              | Type                 | Category    | Status                   | Description                                                                                                    |
| --------------------------------- | -------------------- | ----------- | ------------------------ | -------------------------------------------------------------------------------------------------------------- |
| ApexFlsViolationRule              | Path-based analysis  | Security    | Generally Available (GA) | Detects Create, Read, Update, and Delete (CRUD) and Field-Level Security violations.                           |
| ApexNullPointerExceptionRule      | Path-based analysis  | Error-Prone | GA                       | Identifies Apex operations that dereference null objects and throw NullPointerExceptions.                      |
| AvoidDatabaseOperationInLoop      | Path-based analysis  | Performance | GA                       | Detects database operations in loops that degrade performance.                                                 |
| AvoidMultipleMassSchemaLookups    | Path-based analysis  | Performance | GA                       | Detects scenarios where expensive schema lookups are made more than one time in a path.                        |
| PerformNullCheckOnSoqlVariables   | Path-based analysis  | Performance | GA                       | Identifies SOQL queries with variables in WHERE clauses that lack null checks.                                 |
| RemoveUnusedMethod                | Path-based analysis  | Performance | Pilot                    | Detects methods contained in your code that aren’t invoked from any entry points that Graph Engine recognizes. |
| UnimplementedTypeRule             | Graph-based analysis | Performance | GA                       | Detects abstract classes and interfaces that are non-global and missing implementations or extensions.         |
| UseWithSharingOnDatabaseOperation | Path-based analysis  | Security    | GA                       | Detects database operations outside with-sharing-annotated classes.                                            |

## Running Graph Engine GA Rules

Run all Graph Engine rules against your code, or run a subset of rules by type or by category.

To run the path-based rules, run `scanner run dfa --projectdir MyDirectory`. For example:

> `sf scanner run dfa --projectdir /project/dir --target /project/dir/target1`

To run graph-based analysis rules, run `scanner run --engine sfge --projectdir MyDirectory`. For example:

> `sf scanner run --engine sfge --projectdir /project/dir --target /project/dir/target1`

To run a specific category of rules, include the category. For example:

> `sf scanner run dfa --category Security --projectdir /project/dir --target /project/dir/target`

## Running Graph Engine Pilot Rules

To run each Graph Engine pilot rule, include the `--with-pilot` flag in your request.

To run all Graph Engine rules and all pilot rules, run: `sf scanner run dfa --with-pilot --engine sfge --projectdir MyDirectory`. For example:

> `sf scanner run dfa --with-pilot --engine sfge --projectdir /project/dir --target /project/dir/target1`

To run a specific category of rules including the pilot rules in that category, include the category and the `--with-pilot` flag. For example:

> `sf scanner run dfa --category Performance --with-pilot --engine sfge --projectdir /project/dir --target /project/dir/target1`

## Roadmap

We’re working on adding more rules. In the meantime, give us your [feedback](https://www.research.net/r/SalesforceCA).
