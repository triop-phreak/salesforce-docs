---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b420f8657d95d300854fbed68fcc8658dabce9c2aecd5897d64a2e84125f03a9
title: Common Issues and Recommended Practices
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_migration_common_issues.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_migration_common_issues.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6015ed890c28896bd09bd41f769b34e159741a22aedd25bcab0b7e182e31608f
description: This table describes issues that commonly arise during a transition from Salesforce CPQ to Revenue Cloud, along with the underlying causes and recommended practices for avoiding them.
products:
  - Revenue Cloud
release: "264"
---
# Common Issues and Recommended Practices

This table describes issues that commonly arise during a transition from Salesforce CPQ to Revenue Cloud, along with the underlying causes and recommended practices for avoiding them.

  
| Issue | Cause | Recommended Practice |
| --- | --- | --- |
| Approaching the project as a migration rather than a redesign | Teams focus on replicating Salesforce CPQ functionality instead of rethinking processes. | For each process, consider the purpose behind its current design before designing Revenue Cloud equivalents. |
| Skipping catalog rationalization | Teams underestimate product catalog bloat and defer rationalization. | Define the distinction between your commercial and technical product taxonomy before any technical configuration begins. |
| Migrating inactive pricing rules | Teams move Salesforce CPQ pricing rules that are inactive or redundant without review. | Audit all pricing rules during the assessment phase. Archive rules that no process actively enforces. |
| Underestimating Quote Calculation Plug-ins (QCP) complexity | Teams often poorly document QCP logic. QCP logic is invisible in pricing output. | Map every QCP to its business purpose by using AI explainability tools. Validate outputs by using a small set of quotes that cover a range of representative scenarios. |
| Ignoring data quality prerequisites | Inconsistent attribute naming, duplicate products, and orphaned records carry over into Revenue Cloud. | Invest in data quality remediation before migration begins. Run normalization passes on all attribute values. |
| Insufficient reporting redesign | After go-live, teams discover that they must recreate Salesforce CPQ reports built on custom objects for Revenue Cloud's data model | Identify critical reports before go-live. Rebuild them on Revenue Cloud objects in a sandbox and validate before cutover. |
| Underinvesting in change management and training | Technical teams focus on the system while end users aren't prepared until go-live. Migration teams underestimate the substantial architectural differences between CPQ and Revenue Cloud, assuming existing knowledge transfers directly. | Start end-user enablement well before go-live. Practical workshops that use real data are effective. Ensure all team members managing the migration complete foundational Revenue Cloud training before configuration begins. Ideally, have certified team members available for production maintenance. Revenue Cloud's architecture requires new mental models, not just UI familiarity. |

#### See Also

- [Product Catalog Architecture Changes](https://help.salesforce.com/s/articleView?id=ind.rev_migration_architecture_pcm.htm&release=264.0.0&type=5 "One of the key architectural decisions in the migration is the approach to the product catalog.")
- [Pricing Architecture Changes](https://help.salesforce.com/s/articleView?id=ind.rev_migration_architecture_pricing.htm&release=264.0.0&type=5 "Pricing is one of the most architecturally significant differences between Salesforce CPQ and Revenue Cloud. If not explored early, it's one of the areas where complexity can emerge later. We recommend that the migration team develop a clear understanding of the pricing model changes, and its impact on configuration and migration before design decisions are finalized.")
- [Data Model Changes](https://help.salesforce.com/s/articleView?id=ind.rev_migration_architecture_data_model.htm&release=264.0.0&type=5 "Salesforce CPQ uses custom objects whereas Revenue Cloud uses standard objects. This shift has several implications.")
- [Reporting and Analytics After Migration](https://help.salesforce.com/s/articleView?id=ind.rev_migration_post_analytics.htm&release=264.0.0&type=5 "CPQ and Revenue Cloud use different data models and different objects. Reports, dashboards, and analytics built on CPQ objects must be recreated by using Revenue Cloud's standard objects. Plan for this work early in your migration project to avoid surprises after go-live.")