---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 029f1478529d881b604cd9b817109ab5c5a2257faf10c6f497d0fb0aa2d33c68
title: Imported Data in Salesforce Spiff
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_import.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_import.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cb1ed6d3c57364485c8fae12184ebf88607a5312cfd249122901beabfa0676a5
description: You can manually import data into Salesforce Spiff, in addition to data synced from external sources, such as Salesforce. You can view your imported data in Data Sources and Designer.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Imported Data in Salesforce Spiff

You can manually import data into Salesforce Spiff, in addition to data synced from external sources, such as Salesforce. You can view your imported data in Data Sources and Designer.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

You can view imported records in Data Sources. Go to Data Sources, then click the table name from the Data Imports section. To view a record’s details, click the record. You can access any record that has been imported by either searching or scrolling.

You can also access imported data in Designer. Navigate to Designer, then to the Fields tab (2) under Data (1). Click a table or imported field (3) to preview records in the center panel.

![View the imported data in Designer](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_data_import_designer.png)

## CreatedAt and UpdatedAt Fields

On every imported record, Spiff automatically adds the CreatedAt and UpdatedAt fields, which indicate when a manually imported record was created or last updated, respectively. These fields are available in Data Sources, filters, and Payout Rules. To make these fields available for use in Designer, connect them in Designer. In Designer, click the three dots located in the top right, then select **Sync/Unsync Objects & Fields**. View any of the fields on synced objects by clicking the arrow (**\>**) next to the object name. To connect the CreatedAt or UpdatedAt field, click the plus icon (**+**) in the last column.

After these fields are connected, you can reference either when creating a data filter. For example, maybe you want to easily find all records from an object that were uploaded during a certain time frame.

You can also use these fields in Payout Rules. Include these fields in statements or add them in custom reports.

- **[Primary Keys in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_primary_key.htm&release=264.0.0&type=5)**  
    A primary key helps Salesforce Spiff differentiate records based on a unique ID and determine whether to add new rows or update existing rows on new imports. This value must be unique for each record.
- **[Imported Tables View in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_imported_tables.htm&release=264.0.0&type=5)**  
    Review records that you imported into Salesforce Spiff from the Imported Tables section of the Data Sources page.
- **[Upload Data in the Data Sources Page in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_upload.htm&release=264.0.0&type=5)**  
    To manually upload records into Salesforce Spiff, import .xlsx or .csv files that represent users, deals, accounts, or other objects.
- **[Handle Null Values for Imported Data in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_import_null.htm&release=264.0.0&type=5)**  
    Sometimes when you sync or import data in Salesforce Spiff, fields contain a null value. When Spiff calculates commissions, null values can cause issues because Spiff expects a value for a field, even if the value is zero. To handle null values with imported data, apply a default value for the field in all plans and rules. To handle null values for a specific rule or plan, first create a field on the rule or plan and then specify null handling for that field.
- **[Troubleshoot Errors in Imported Data in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_import_troubleshoot.htm&release=264.0.0&type=5)**  
    If errors occur when you import data in Salesforce Spiff, download and review the error logs from the Import History tab in the Data Sources page.
- **[Import Currency Rates in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_import_currency.htm&release=264.0.0&type=5)**  
    If you don't sync currency rates from Salesforce in Salesforce Spiff, you can specify your own conversation rate from your corporate currency setting in Spiff to other currencies. Download, modify, and upload a template currency rate file.
- **[Soft-Delete Imported Records in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_import_soft_delete.htm&release=264.0.0&type=5)**  
    To exclude imported records from commission calculations in Salesforce Spiff but keep the records available and searchable, you can soft-delete the records. For example, maybe you want to keep some records available for audit purposes, so you don't want to delete them permanently.
- **[Import Adjustments and Create an Adjustment Rule in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_import_adjustment.htm&release=264.0.0&type=5)**  
    Adjust the total commission amount for a period in Salesforce Spiff. To make a large number of adjustments at once, upload a file that includes all the adjustment records. Configure a rule so that the adjustment data in the upload file applies to the appropriate reps in the appropriate period.