---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d6ab4f2176a0dca5aaffed9b8bbd8cb841176c117f2bbcae6dead6dc495c299a
title: Salesforce Spiff Release Notes for December 15, 2025
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/rn_spiff_2025_dec_15.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.rn_spiff_2025_dec_15.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3132d0f25cf0b9a782ba6b539025fe4d7da5b196b47cb4e28b07c1d349cd52cd
description: Expand the scale and sophistication of your company’s incentive compensation management program. Integrate Salesforce Spiff with other systems more efficiently, and help your sales team understand complex statement details more effectively.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Salesforce Spiff Release Notes for December 15, 2025

Expand the scale and sophistication of your company’s incentive compensation management program. Integrate Salesforce Spiff with other systems more efficiently, and help your sales team understand complex statement details more effectively.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

## Help Your Sales Team Understand Statement Metrics and Data

Keep your sales reps and managers informed and motivated by providing more transparency around the metrics and data that contribute to payout amounts. To help explain what data the statement shows or describe how Spiff calculated amounts, add custom tooltips to supported parts of a statement. This added context also helps Spiff admins avoid a few headaches by deflecting disputes or resolving questions in advance.

**How:** When you’re editing a statement, click the three dots menu in one of these locations and select **Add Tooltip Description**. Tooltips can include a text description and an optional link.

- Metric tile at the top of the statement
- Key Metrics and Data card in a payout rule
- Obligations table column header

![Editing a statement, showing the option to add a tooltip description](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_statement_add_tooltip.png)

When you save your changes and refresh the statement, tooltips are visible when you hover over the part of the statement where you added it.

SEE ALSO

- [Add Tooltip Descriptions to Statement Metrics and Payout Rules](https://help.salesforce.com/s/articleView?id=sales.spiff_statement_design_tooltip.htm&release=264.0.0&type=5 "Help sales reps and managers better understand the information they see in Salesforce Spiff statements, and help Spiff admins deflect and resolve cases more efficiently. Add tooltip descriptions that explain metric tiles, key metrics and data, or obligations table columns. Edit the default, visible descriptions of certain payout rules.")

## Deliver a Simpler, Less Noisy Statement Experience

Help your sales reps and managers find meaningful statement payout details more quickly and filter out information that isn’t pertinent to their role. Hide metrics tiles and data cards from a rep’s view of a statement when those tiles or cards don’t have any data to show. When a statement hides placeholders and shows only information that adds value, your sales team can focus their time on other important work.

**How:** When you’re editing a statement, click the three dots menu in one of these locations and select **Hide Metric If Null**.

- Metric tile at the top of the statement
- Key Metrics and Data card in a payout rule

![Editing a statement, showing the Hide Metric If Null option](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_statement_hide_if_null.png)

After you turn on this option, the tile or card shows a label, Hidden if null. When you save your changes and refresh the statement, the tile or card with no value doesn’t appear. This option is dynamic. If the tile or card has this option turned on, it’s hidden only during statement periods when there’s no value to show.

To turn off this option, click the three dots menu again and select **Show Metric If Null**.

SEE ALSO

- [Hide Empty Metrics from a Rep’s Statement](https://help.salesforce.com/s/articleView?id=sales.spiff_statement_design_hide_if_null.htm&release=264.0.0&type=5 "Simplify the information shown in a statement in Salesforce Spiff so that sales reps and managers can focus on key details. If a statement metric doesn’t produce a value during the statement period, hide the metric so that the resulting statement shows only meaningful values.")

## Provide More Flexibility for Helping Sales Reps Estimate Commission

Build a more thorough process for creating and testing real-time compensation management calculations that estimate a rep’s potential commission on quotes and opportunities. Install and configure the Spiff Commission Estimator managed package in any Salesforce org that you connected to Spiff, including sandboxes.

**Why:** Previously, you could install the estimator only in one Salesforce environment that you connected, and the estimator wasn’t compatible with sandboxes.

**How:** Now, you can install the estimator in any Salesforce environment that you connected in Spiff, including sandboxes.

SEE ALSO

- [Considerations for Setting Up the Salesforce Spiff Commission Estimator](https://help.salesforce.com/s/articleView?id=sales.spiff_estimator_prerequisites.htm&release=264.0.0&type=5 "Setting up the Salesforce Spiff Commission Estimator for quotes and opportunities includes several configuration steps and decisions. Before you get started, review some important considerations.")
- [Install Salesforce Spiff Commission Estimator](https://help.salesforce.com/s/articleView?id=sales.spiff_estimator_install.htm&release=264.0.0&type=5 "To install the Salesforce Spiff Commission Estimator managed package, configure prerequisites and install the package from an installation link.")

## Export Custom Reporting Data More Efficiently

Download custom reporting data from Salesforce Spiff for integration with other systems more quickly, and save some cloud storage space along the way. With the Salesforce Spiff Reporting API, export a Spiff custom report as .csv.gz files, which are .csv files compressed with gzip. This option exports reports more quickly, at a smaller file size and with fewer total files created, than uncompressed .csv files. Spiff also supports a larger file size limit for exports, regardless of compression.

**Why:** Previously, you could export custom reports with the API only as uncompressed .csv files. If a report exceeded 50 MB, the Spiff Reporting API created multiple uncompressed .csv files, up to 40 separate files or 2 GB total. This option used a considerable amount of time and data storage.

Now, the maximum file size increases from 50 MB to 500 MB and you can export uncompressed .csv files or compressed .csv.gz files. If a report is less than 500 MB, the Spiff Reporting API creates only one file, regardless of compression. If a report exceeds 500 MB, the uncompressed option creates multiple files, up to 4 separate files or 2 GB total. The compressed option also creates multiple files, but fewer than 4 separate files. The exact number of files depends on the compression at run time.

**How:** The optional `compressed` parameter on the `requestExport` endpoint specifies whether the Spiff Reporting API exports the report as compressed .csv.gz files (`true`) or as uncompressed .csv files (`false`). The default is `false`.

SEE ALSO

- [_Salesforce Spiff Developer Guide_: Limits for Salesforce Spiff Reporting API](https://developer.salesforce.com/docs/sales/spiff/guide/reporting-api-limits.html)
- [_Salesforce Spiff Developer Guide_: requestExport](https://developer.salesforce.com/docs/sales/spiff/references/spiff-reporting-api-reference?meta=requestExport)