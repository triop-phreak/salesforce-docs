---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a02f45df86f853c334a603d647d872fcb58d5f5eaf344aa5569c39603c0d7cb1
title: Operational Planning Considerations for Migration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_migration_operational_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_migration_operational_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9fd3d46e82731207e33f8ca290d0681495b399f511432c002c077fffbad96edc
description: Before any migration work begins, review the operational and licensing considerations. These are not design decisions but practical requirements that apply regardless of your migration strategy. We recommend that the migration project lead, Salesforce admin, and IT or licensing owner review these considerations before any configuration or migration activity starts.
products:
  - Revenue Cloud
release: "264"
---
# Operational Planning Considerations for Migration

Before any migration work begins, review the operational and licensing considerations. These are not design decisions but practical requirements that apply regardless of your migration strategy. We recommend that the migration project lead, Salesforce admin, and IT or licensing owner review these considerations before any configuration or migration activity starts.

- **[Retain at Least One Active Salesforce CPQ License](https://help.salesforce.com/s/articleView?id=ind.rev_migration_operational_considerations_cpq_license.htm&release=264.0.0&type=5)**  
    Retain at least one active CPQ license throughout the entire migration period in both production and any sandbox where Revenue Cloud is being configured or tested. Retaining the CPQ license ensures that the team can reference, validate against, or roll back to CPQ data when needed.
- **[Determine Your Deployment Model and Org Strategy](https://help.salesforce.com/s/articleView?id=ind.rev_migration_operational_considerations_deployment_org_types.htm&release=264.0.0&type=5)**  
    Where you deploy Revenue Cloud is part of your company's broader strategy for the Salesforce Platform, not just a migration decision. Many companies run multiple Salesforce clouds, including Sales Cloud, Service Cloud, Experience Cloud, and Field Service. Determine the Salesforce org in which you want Revenue Cloud to deploy within that wider context rather than in isolation. If your company has a defined Salesforce org strategy, such as a plan to consolidate clouds into a single org or a deliberate multi-org model by region or business unit, align the Revenue Cloud deployment decision to that strategy. Involve your Salesforce account executive and platform architect early in this conversation, as the decision has implications beyond the migration from CPQ to Revenue Cloud.
- **[Managing Coexistence During the Transition Period](https://help.salesforce.com/s/articleView?id=ind.rev_migration_operational_considerations_overlap_period.htm&release=264.0.0&type=5)**  
    Regardless of whether you choose to use the same org or a new org, there will be a period during which CPQ and Revenue Cloud are both in active use. This is expected, but it requires deliberate planning.