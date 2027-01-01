---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 175ca80c47bcbe0dee9feaaa80b700ff3c55a250aab3e4bc4f30edd6cbd2131d
title: Considerations for Importing and Exporting Pricing Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_considerations_for_importing_and_exporting_pricing_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_considerations_for_importing_and_exporting_pricing_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8cfbcb3eeef6f8b12c3b872d51259352bc22e04ea2f5ec121ae32eeb9dd5788f
description: Use a packaged file to import and export pricing metadata from one org to another, including pricing recipes, decision tables, context definitions, and pricing procedures. These metadata components are crucial for ‌pricing processes, where pricing procedures use recipes for accurate calculations.
products:
  - Revenue Cloud
release: "264"
---
# Considerations for Importing and Exporting Pricing Data

Use a packaged file to import and export pricing metadata from one org to another, including pricing recipes, decision tables, context definitions, and pricing procedures. These metadata components are crucial for ‌pricing processes, where pricing procedures use recipes for accurate calculations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

Pricing recipes are associated with decision tables, other individual decision tables, and context definitions. A pricing procedure then calls these definitions to perform pricing calculations. When you export or import this data, you must follow certain guidelines to ensure the data is transferred successfully.

## Key considerations when you export pricing data to a package file

- Before you do anything else, export your context definitions and decision tables.
- When you export a pricing recipe, all the decision tables and discovery procedures mapped to it are packaged together.
- The default pricing recipe selected from the Setup page is packaged with the default pricing procedure.
- The decision tables associated with a procedure, including the org’s default pricing procedure, are packaged with the procedure.

## Key considerations when you import pricing data from a package file

- Import your context definitions and decision tables before anything else.
- Before you import the pricing procedures, make sure you import all pricing recipes and the decision tables associated with the procedure.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Before importing data, check your org's current decision tables to ensure you're within the limits. Importing decision tables without verifying available space may cause the data import to fail.

- **[Export and Import Your Pricing Data](https://help.salesforce.com/s/articleView?id=ind.pricing_export_and_import_your_pricing_data.htm&release=264.0.0&type=5)**  
    To create a new package with your pricing data to reuse them in another Salesforce org, create a new package and deploy it on another Salesforce org.