---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 19dc6c980c7ac865a5e722891091338ba9c13f9b052e8cb68aec72df8bf61b18
title: Contact and Lead Imports
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/sales_core_import_csv.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.sales_core_import_csv.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f2e818de14d35ce4811a6b28a76a73e17a4cf586da297196aeea55ca293bc41f
description: If you have permission to import data, you can import up to 50,000 contacts and leads at a time by using a CSV file and a simplified import flow. If you have access to the Data Import Wizard, or are part of an Einstein Activity Capture configuration that allows contact syncing, you can select the method you want to use at the time of import.
products:
  - Sales Cloud
release: "264"
---
# Contact and Lead Imports

If you have permission to import data, you can import up to 50,000 contacts and leads at a time by using a CSV file and a simplified import flow. If you have access to the Data Import Wizard, or are part of an Einstein Activity Capture configuration that allows contact syncing, you can select the method you want to use at the time of import.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Performance</strong> editions</td></tr></tbody></table>

The Basic Data Import is for importing new contacts or leads only. Ask your Salesforce admin to turn on the Basic Data Import in Salesforce, which is available in Enterprise and Performance editions. Then, if you have the View Setup and Configuration permission plus permission to import contacts or leads, you can select how to import new contacts or leads based on your system configuration.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_important.png)

Important When completing the import, the **Import from File** option supports UTF-8 character encoding only. If you require a different character encoding format, select **Import, Update, or Export** to complete your import by using the Data Import Wizard, which allows you to select a character code standard.

The CSV file import uses the same data matching and import rules as the Data Import Wizard and offers these key features.

- Easy to follow, guided experience.
- A sample CSV file to ensure your data is in the right format.
- Automated matching to data already in your system to identify duplicate records.
- Easy to select options to map fields in your file to fields in Salesforce.
- Previews of mapped fields.

After you import your data, you receive an email summary with the results of the import. If the import failed due to multiple errors, an error details file is attached. If the import failed only because of duplicate records, no error details are attached.

Salesforce recommends that you test a small file first to make sure that you’ve prepared your source data correctly. Any duplicate leads are identified by matches in Name only.

The Basic Data Import can import leads with custom lookup fields related to custom objects, as long as there's more than one. If there's only one custom lookup field related to a custom object, use the Data Import Wizard or Data Loader. Also use the Data Import Wizard or Data Loader for these situations.

- You have a large or complex import job.
- You're importing data for objects other than leads or contacts.
- You're importing updates to existing contacts and leads.
- You have a Salesforce edition that doesn't support Basic Data Import.

#### See Also

- [Choosing a Method for Importing Data](https://help.salesforce.com/s/articleView?id=xcloud.import_which_data_import_tool.htm&type=5&language=en_US)
- [What is Imported for Business Accounts and Contacts?](https://help.salesforce.com/s/articleView?id=xcloud.for_accounts_and_contacts.htm&type=5&language=en_US)
- [What is Imported for Leads?](https://help.salesforce.com/s/articleView?id=xcloud.for_leads.htm&type=5&language=en_US)