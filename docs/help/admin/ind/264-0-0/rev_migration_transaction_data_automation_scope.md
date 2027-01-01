---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 694f8cc89929913b82735c8370257e528d45c8972546928ab605414f42f23d27
title: Automation Scope for Data Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_migration_transaction_data_automation_scope.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_migration_transaction_data_automation_scope.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c7ac08ecc256e71956e9c862f095bb8ef35cc2ab79ebab6574b63b19ea18035f
description: Use this table to understand the level of automation for each data component during migration, and the data component that requires manual effort or expert review.
products:
  - Revenue Cloud
release: "264"
---
# Automation Scope for Data Components

Use this table to understand the level of automation for each data component during migration, and the data component that requires manual effort or expert review.

  
| Component | Automation Scope | Automation Notes |
| --- | --- | --- |
| Product Catalog | Largely automated | Migration of products, bundles, options, and attributes can largely be automated. |
| Price books | Largely automated | Migration of price books and discount schedules can largely be automated. |
| Pricing Rules and Pricing Logic | Assisted by AI and partially manual | Migration of rule analysis can be automated. Moving to pricing procedures often requires manual redesign. |
| Assets and Subscriptions | Assisted by AI and partially manual | Migrated to Customer Asset Lifecycle Management (CALM). Sequencing of history chains requires careful manual validation. |
| Quote Calculation Plug-ins (QCPs) | Manual only | Requires reimplementation in Revenue Cloud by using flows and pricing procedures. Migration tooling provides explainability reports to support the redesign. |
| Approvals and Document Templates | Manual only | Handled as a separate workstream and not covered by migration tools. |
| Integrations | Manual only | Enterprise Resource Planning (ERP) and billing integrations require a separate field-remapping strategy. |