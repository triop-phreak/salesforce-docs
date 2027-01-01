---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0b27da4af0bcf1ecfdaa93a4f8146472245a86039bcc1d208238beac31d0e3c9
title: Considerations When Migrating Microsoft 365 Word Templates Across Environments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_migrate_ms_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_migrate_ms_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6aba1cb84a0259be8d3114089cd07604aad8f85ceccccebb34309fb5dfb2c5dc
description: When you move Microsoft 365 document templates between Salesforce orgs, such as from a sandbox to a production org, the structure, clause relationships, and section-level access controls are preserved. Before migrating a template, keep these considerations in mind.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Considerations When Migrating Microsoft 365 Word Templates Across Environments

When you move Microsoft 365 document templates between Salesforce orgs, such as from a sandbox to a production org, the structure, clause relationships, and section-level access controls are preserved. Before migrating a template, keep these considerations in mind.

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Unlimited**, **Professional**, and **Developer** Editions |

## How Reference Preservation Works

Template migration requires that all clause records, clause versions, and related profile data already exist in the target org. Migrate this data separately by using a data migration tool. If a referenced clause is missing in the target org, template migration stops to prevent broken references. See [Clause Migration Considerations](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/deployment_contracts_clause_migration.htm), and [Clause Validations and Migration Constraints](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/deployment_contracts_clause_validation_migration_constraints.htm).

Template migration relies on built-in key mapping to resolve references in the target org. When the required data is available, migration preserves:

- Clause references, including clause versions
- Section structure within the template
- Section-level access controls tied to profiles

This alignment helps maintain template integrity and reduces the need for manual corrections after migration.

## Considerations

- Before migrating a template, move all clause records, clause versions, and related profile data to the target org.
- To prevent reference mismatches, don’t modify the clause data in the source or target org between clause migration and template migration.
- If a template uses custom fields in token mappings, migrate those fields to the target org before migration.
- Use unique names for clauses and clause sets to prevent references from failing or resolving incorrectly.
- Before migrating, make sure that all referenced clauses are active in the target org.
- Make sure that all referenced profiles exist and are uniquely named in the target org.
- When creating a custom profile, don’t use the reserved profile names PT1 through PT14.
- Depending on template content, migrating many templates at one time can exceed metadata size limits.

#### See Also

- [Export and Import of Document Templates in Salesforce Orgs](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_export_and_import_document_templates_in_salesforce_orgs.htm&type=5&language=en_US)