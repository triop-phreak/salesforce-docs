---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d6d82d615203025badc9aa08bf0924289fe7e9a34b76426db7e1d812437ffe1f
title: Process Multiple Outcomes from Decision Tables in Context-Aware Expression Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_bre_multiple_outcome_decision_tables_in_context_expression_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_bre_multiple_outcome_decision_tables_in_context_expression_sets.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 475caf16c461729bf09b826b8383bb99db7268a3b265fd504d3f02ee41d79531
description: Leverage the power of decision tables that return multiple outputs from a single input within context-aware expression sets. Previously, expression sets could only process a single matching result from a decision table lookup, even if the table was configured to return multiple matches. Now, you can retrieve a list of all matching outcomes and use them in subsequent calculation or logic steps.
release: "262"
---
# Process Multiple Outcomes from Decision Tables in Context-Aware Expression Sets

Leverage the power of decision tables that return multiple outputs from a single input within context-aware expression sets. Previously, expression sets could only process a single matching result from a decision table lookup, even if the table was configured to return multiple matches. Now, you can retrieve a list of all matching outcomes and use them in subsequent calculation or logic steps.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions where Business Rules Engine and Context Service are enabled.

**How:** First, configure a decision table to return multiple outputs and set its result filter to **Output Order**. Then, in Expression Set Builder, add a **Lookup Table** step and select a decision table configured for multiple results. Finally, click **Map Variables** and select **Process multiple decision table outputs**.

#### See Also

- [_Salesforce Help_: How Result Filters Work](https://help.salesforce.com/s/articleView?id=https://help.salesforce.com/s/articleView?id=ind.bre_how_decision_table_result_filter.htm&type=5&language=en_US)