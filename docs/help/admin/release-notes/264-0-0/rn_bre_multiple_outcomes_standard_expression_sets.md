---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d96d0ec2858dc4db61ed151efcd8887d98f84cea9db4f54455a59a82226b4336
title: Process Multiple Outcomes from Decision Tables in Expression Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_bre_multiple_outcomes_standard_expression_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_bre_multiple_outcomes_standard_expression_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2f50c1cdd9a21a02c1003025852cef4e299d744c983278846678bf68b93fefb6
description: Use decision tables that return multiple outputs from a single input in standard expression sets, even in orgs that don't use Context Service. Previously, only expression sets built on a context definition could process more than one matching result from a decision table lookup.
products:
  - Cross Cloud
release: "264"
---
# Process Multiple Outcomes from Decision Tables in Expression Sets

Use decision tables that return multiple outputs from a single input in standard expression sets, even in orgs that don't use Context Service. Previously, only expression sets built on a context definition could process more than one matching result from a decision table lookup.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions where Business Rules Engine is enabled.

**How:** In Expression Set Builder, add a Lookup Table step and select a decision table that's configured to return multiple outputs. Click **Map Variables**, and turn on the option to process multiple decision table outputs. Expression Set Builder maps the decision table outputs by creating the required list variables.