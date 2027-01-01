---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 183ae7b17cb1f4fb18bddcf4c048b77895455020efcce3244120227bef7999bd
title: Imported Tables View in Salesforce Spiff
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_imported_tables.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_imported_tables.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6776a0be595a9353a6b654ec11ce47a0ce0025e6027602012480fc5960c2e178
description: Review records that you imported into Salesforce Spiff from the Imported Tables section of the Data Sources page.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Imported Tables View in Salesforce Spiff

Review records that you imported into Salesforce Spiff from the Imported Tables section of the Data Sources page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

Go to the Data Imports section of the Data Sources page and click the **Imported Tables** header. Or, click **View Results** after your data imports successfully.

## Overview Tab

The Overview tab shows the name of each data table with a time stamp for when the table was most recently updated. The Quotas and Quota Types tables are included by default, even if you haven't imported quotas or quota types.

To export a template of the table or to export all records from the table, hover over a table and click the three dots. The export options go to the export history tab, where you can download the export. The template helps you easily import new data for the same table later by providing consistent field names.

Depending on the table, the template can include normalized fields that weren't included in the original upload. For example, for a table of accounts data, the template includes a soft\_deleted field that isn't required for the original upload. If you download all records from a table, the soft\_deleted field indicates whether a record was deleted.

## Import History Tab

The Import History tab shows every file imported into Spiff, including the name of the file, a summary of how many records were added or rejected, the import date, who imported the file, and the outcome of the import.

![Import History tab in Imported Tables](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_import_history.png)

For each file in the history, click the three dots at the end of the row to download these files.

- The original file.
- An errors file that lists records that weren't imported. See [Troubleshoot Errors in Imported Data in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_import_troubleshoot.htm&release=264.0.0&type=5 "If errors occur when you import data in Salesforce Spiff, download and review the error logs from the Import History tab in the Data Sources page.").
- A duplicates file that lists records that were identified as duplicates. This file can help you locate any unintentional changes in your data. Each duplicate record also indicates if it was skipped, overridden, or updated.

If the import had no errors or duplicates, only the original file is downloaded.

## Export History Tab

The Export History tab lists the exports made from the Imported Tables view. You can download an export as often as you want, or you can delete an export permanently.

#### See Also

- [Soft-Delete Imported Records in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_import_soft_delete.htm&release=264.0.0&type=5 "To exclude imported records from commission calculations in Salesforce Spiff but keep the records available and searchable, you can soft-delete the records. For example, maybe you want to keep some records available for audit purposes, so you don't want to delete them permanently.")