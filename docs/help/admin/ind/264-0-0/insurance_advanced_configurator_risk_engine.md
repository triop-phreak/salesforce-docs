---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b4a16da3f58e89e2685b912d88d971774e16ab605c8d936037be98324c788259
title: Update the Transaction Type to Use Standard Configurator
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_advanced_configurator_risk_engine.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_advanced_configurator_risk_engine.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 95cc124166b8d5bd2e01a1881c8d2d1ef60c9cbf70b37e9c9f735876700c0ae5
description: If you enabled Advanced Configurator but need existing quotes to run with Standard Configurator instead, create a Standard Configurator transaction type and update quotes to use it. Existing quotes then run with Standard Configurator rules, while new quotes use the default TPT you specify.
products:
  - Insurance
release: "264"
---
# Update the Transaction Type to Use Standard Configurator

If you enabled Advanced Configurator but need existing quotes to run with Standard Configurator instead, create a Standard Configurator transaction type and update quotes to use it. Existing quotes then run with Standard Configurator rules, while new quotes use the default TPT you specify.

1. Create a Standard Configurator TPT.
2. For a small number of quotes, manually edit each quote and set the Transaction Type to the Standard Configurator TPT you created.
3. For large number of quotes:
    1. Export existing quotes to a .csv file using the following SOQL query: `SELECT Id, TransactionType FROM Quote`
        
        Apply filters to narrow results to the quotes you want to update.
    2. In the exported CSV file, replace the values in the TransactionType column with the DeveloperName of your Standard Configurator TPT.
    3. Use Workbench to bulk update Quote records with the CSV file. Use Async update if you’re working with large datasets.

## Update Procedure Plan Definition

Ensure quotes use the Standard Configurator by adding criteria for the new transaction processing type in the procedure plan.

1. From Setup, in the Quick Find box, find and select **Procedure Plan Definitions**.
2. Open the procedure plan definition that you've configured for Insurance.
3. Click **Deactivate**.
4. In the Quote-level Procedure Plan Sections, locate the pricing procedure section.
5. Add a new condition to use the correct pricing procedure.
    
      
    | resource | operator | output value |
    | --- | --- | --- |
    | Label | Equals | Standard Configurator |
    
    In the condition, specify the DeveloperName of the Standard Configurator TPT.
6. Save and activate your procedure plan definition.

- Updated quotes continue to run with Standard Configurator rules.
- New quotes run with the default TPT set in Revenue Settings. If no default TPT is set, new quotes default to Advanced Configurator.