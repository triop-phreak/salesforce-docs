---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ded0bab5b9d054ba179c38914337b1d28f00b84404d5a866037f9c15ab9878ed
title: Migrate to Revenue Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_data_migration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_data_migration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 818e670914bf5995dc88f1d60f88512c5879b4bf6787e461ec020c7259d916b0
description: Revenue Cloud is a native platform that brings together your entire revenue lifecycle. Transitioning from Salesforce CPQ and Salesforce Billing to Revenue Cloud requires updates to the system architecture that manages your revenue lifecycle. This architecture changes the way you model data, design business processes, and govern data.
products:
  - Revenue Cloud
release: "264"
---
# Migrate to Revenue Cloud

Revenue Cloud is a native platform that brings together your entire revenue lifecycle. Transitioning from Salesforce CPQ and Salesforce Billing to Revenue Cloud requires updates to the system architecture that manages your revenue lifecycle. This architecture changes the way you model data, design business processes, and govern data.

This section covers the guidance for Salesforce CPQ and Salesforce Billing users who are planning to migrate to Revenue Cloud with [any of the licenses](https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&release=264.0.0&type=5 "Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org."). It covers each phase of the migration journey, starting with understanding your current implementation and evaluating migration strategies, through to building readiness by addressing technical prerequisites, data migration, and integration requirements. This guidance makes sure that you can plan and execute a well-prepared transition.

For an overview of migration paths, rollout options, and business considerations, see [Move from Salesforce CPQ to Revenue Cloud](https://www.salesforce.com/sales/cpq/migrations/).

## Target Audience

This migration guidance is intended for functional teams and practitioners who are exploring, planning, or leading a transition from Salesforce CPQ and Salesforce Billing to Revenue Cloud. Relevant roles include solution architects, revenue operations professionals, business analysts, product owners, and IT leads. Review the guidance to learn about these aspects.

- Details of a transition from Salesforce CPQ and Salesforce Billing to Revenue Cloud, and its differences from a standard data migration.
- Strategies to approach your architecture, data model, and business processes in Revenue Cloud.
- The migration options available to companies of varying sizes and complexities. For example, a small Software as a Service (SaaS) business with a straightforward product catalog and standard pricing has a different migration journey than a global enterprise with large asset volumes, complex pricing rules, and deep Enterprise Resource Planning (ERP) integrations.
- Methods to plan your rollout, cutover, and data migration strategies.
- Criteria for measuring a successful transition and common pitfalls to avoid.

## Before You Migrate

Learn about key Revenue Cloud features, their differences from Salesforce CPQ, and the planning required for a successful migration. These sections walk you through readiness assessments, migration strategies, architectural changes, and data migration guidance.

- **[Assess Revenue Cloud Capabilities for Your Migration](https://help.salesforce.com/s/articleView?id=ind.rev_migration_planning.htm&release=264.0.0&type=5)**  
    Revenue Cloud is a unified platform that enables companies to rethink how they manage the entire revenue lifecycle, from product catalogs to invoicing. It's not just the next version of Salesforce CPQ. Migrating to Revenue Cloud requires careful planning and a clear business case. This topic outlines Revenue Cloud capabilities to help your team assess where Revenue Cloud fits in your broader revenue strategy.
- **[Key Differences Between Revenue Cloud and Salesforce CPQ](https://help.salesforce.com/s/articleView?id=ind.rev_migration_revenue_differences_from_cpq.htm&release=264.0.0&type=5)**  
    Before planning your migration, review the various aspects of Revenue Cloud and how this platform differs from Salesforce CPQ.
- **[Prepare to Migrate to Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.rev_migration_phases.htm&release=264.0.0&type=5)**  
    A well-prepared migration team makes better decisions and avoids common pitfalls. Before you begin the migration to Revenue Cloud, assess your company's readiness in phases. Complete all the tasks of each phase in the mentioned sequence before moving to the next phase. There’s no set time frame. Progress at a pace that fits the business needs and complexity of your company.
- **[Operational Planning Considerations for Migration](https://help.salesforce.com/s/articleView?id=ind.rev_migration_operational_considerations.htm&release=264.0.0&type=5)**  
    Before any migration work begins, review the operational and licensing considerations. These are not design decisions but practical requirements that apply regardless of your migration strategy. We recommend that the migration project lead, Salesforce admin, and IT or licensing owner review these considerations before any configuration or migration activity starts.
- **[Evaluate and Select a Migration Strategy](https://help.salesforce.com/s/articleView?id=ind.rev_migration_strategies.htm&release=264.0.0&type=5)**  
    There’s no single correct migration strategy. The right approach depends on what you found in your assessment in Phase 1, the risk tolerance of your company, and the scope of your future-state design. Use this section to translate your CPQ complexity profile into a strategy that fits your situation.
- **[Transactional Data Migration Scope and Approaches](https://help.salesforce.com/s/articleView?id=ind.rev_migration_transaction_data_scope_approaches.htm&release=264.0.0&type=5)**  
    The data models between CPQ and Revenue Cloud differ significantly. Migrate object relationships, field mappings, and the business logic governing data validity in a structured manner.
- **[Data Dependencies Based on Source System](https://help.salesforce.com/s/articleView?id=ind.rev_data_migration_scenarios.htm&release=264.0.0&type=5)**  
    Data migration requirements for Revenue Cloud vary based on your source system and migration path. Before you migrate data, identify and document your migration path because each path carries unique data dependencies and field requirements.
- **[Migration Implementation Considerations](https://help.salesforce.com/s/articleView?id=ind.rev_migration_implementation_considerations.htm&release=264.0.0&type=5)**  
    Follow these deployment standards when migrating large volumes of historical records to ensure system stability and data accuracy.
- **[Migration Tools and Accelerators](https://help.salesforce.com/s/articleView?id=ind.rev_migration_tools.htm&release=264.0.0&type=5)**  
    Several tools are available to accelerate the migration from Salesforce CPQ to Revenue Cloud. These tools help with assessment, data extraction, migration automation, and validation. Keep in mind that tools don't replace human design decisions, particularly for custom logic and integration remapping.
- **[Rollout and Cutover Strategy](https://help.salesforce.com/s/articleView?id=ind.rev_migration_rollout_cutover.htm&release=264.0.0&type=5)**  
    The way you sequence your go-live is as important as the way you design the solution. Make rollout strategy decisions early in the program. These decisions directly affect your data migration scope, integration design, cutover approach, and change management plan.
- **[Reporting and Analytics After Migration](https://help.salesforce.com/s/articleView?id=ind.rev_migration_post_analytics.htm&release=264.0.0&type=5)**  
    CPQ and Revenue Cloud use different data models and different objects. Reports, dashboards, and analytics built on CPQ objects must be recreated by using Revenue Cloud's standard objects. Plan for this work early in your migration project to avoid surprises after go-live.
- **[Change Management and Organizational Readiness](https://help.salesforce.com/s/articleView?id=ind.rev_migration_change_management.htm&release=264.0.0&type=5)**  
    User adoption is one of the most important factors in a successful deployment. Revenue Cloud introduces meaningful changes to the work of sales reps, finance teams, legal teams, and operations teams. Treating change management as a planned, parallel workstream from the beginning reduces disruption at go-live and supports adoption after go-live.
- **[Common Issues and Recommended Practices](https://help.salesforce.com/s/articleView?id=ind.rev_migration_common_issues.htm&release=264.0.0&type=5)**  
    This table describes issues that commonly arise during a transition from Salesforce CPQ to Revenue Cloud, along with the underlying causes and recommended practices for avoiding them.
- **[Migrate Data to Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.rev_migration_data.htm&release=264.0.0&type=5)**  
    Learn how to migrate specific types of data to Revenue Cloud. Understand the migration approaches, procedures, and considerations, including related records and their dependencies.