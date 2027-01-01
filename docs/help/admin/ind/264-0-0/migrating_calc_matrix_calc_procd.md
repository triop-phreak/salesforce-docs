---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1cb46b4ff0b80824d2c601f19ea76eade8d7041ffb8e7e54567f6198933ca68a
title: Calculation Matrix and Procedure Migration to Business Rules Engine
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/migrating_calc_matrix_calc_procd.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.migrating_calc_matrix_calc_procd.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8b34bc95b8e1dce382138da635f501e12e471933936608ffb490ed2f089988a5
description: To use calculation procedures and calculation matrices from Omnistudio as Business Rules Engine components, migrate these Omnistudio components as expression sets and decision matrices.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Calculation Matrix and Procedure Migration to Business Rules Engine

To use calculation procedures and calculation matrices from Omnistudio as Business Rules Engine components, migrate these Omnistudio components as expression sets and decision matrices.

### Required Editions

To migrate a calculation procedure as an expression set, and a calculation matrix as a decision matrix, use the [CalculationMatrixMigrationService](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/apex_class_BusinessRule_CalculationMatrixMigrationService.htm#apex_class_BusinessRule_CalculationMatrixMigrationService) and [CalculationProcedureMigrationService](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/apex_class_BusinessRule_CalculationProcedureMigrationService.htm) Apex classes.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for clouds that have Business Rules Engine enabled</td></tr></tbody></table>

- **[Considerations for Migrating Calculation Matrices and Procedures](https://help.salesforce.com/s/articleView?id=ind.considerations_migrating_calc_matrix_calc_procd.htm&release=264.0.0&type=5)**  
    Before you migrate your calculation matrices and calculation procedures as decision matrices and expression sets respectively, review these migration recommendations and the post-migration behavior of these components.
- **[Migration Scenarios and Workflow](https://help.salesforce.com/s/articleView?id=ind.migration_scenarios_and_workflow.htm&release=264.0.0&type=5)**  
    Let’s look at a few scenarios for migrating calculation matrices as decision matrices and calculation procedures as expression sets. Let’s also review the migration workflow for various states of the calculation matrices and calculation procedures.
- **[Migration Limitations](https://help.salesforce.com/s/articleView?id=ind.calc_matrix_procd_migration_limits.htm&release=264.0.0&type=5)**  
    Before you migrate calculation matrices and procedures as decision matrices and expression sets, consider these migration limitations.