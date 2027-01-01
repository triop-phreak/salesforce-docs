---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ecd9137e12c367370bd5f05e99270c768e2490b62390fe24ead7cc9aabc4b3b6
title: Import Recurring Donations and Installment Opportunities
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/npsp_import_rd2_and_opps.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.npsp_import_rd2_and_opps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 411ff8017e861869342d330b90452600d03403e30b29981f18e2271428c40125
description: Learn how to bring existing recurring gift data into NPSP.
products:
  - Nonprofit
release: "264"
---
# Import Recurring Donations and Installment Opportunities

Learn how to bring existing recurring gift data into NPSP.

You should be familiar with editing spreadsheets and using a data import tool such as [Data Loader](https://help.salesforce.com/articleview?id=data_loader.htm&type=5).

If you're using Elevate for your online donations, see [Import Recurring Donations Overview](https://help.salesforce.com/s/articleview?id=sfdo.el_import_rd_overview.htm).

## Setup—Before You Begin

1. Confirm that you've upgraded to Enhanced Recurring Donations. See [Which Version of Recurring Donations Am I Using?](https://help.salesforce.com/s/articleView?id=sfdo.npsp_which_version_of_rds_am_i_using.htm&release=264.0.0&type=5 "A Salesforce system administrator can determine the version of recurring donations installed in your org.")
2. Confirm that you've enabled [Automatic Recurring Donation Naming](https://help.salesforce.com/s/articleView?id=sfdo.npsp_automatic_rd_naming.htm&release=264.0.0&type=5 "NPSP provides an automatic naming convention for Recurring Donations. Learn how to customize it."). Alternatively, you can plan to include Recurring Donations Names in your import spreadsheet.
3. Confirm that you've mapped [Recurring Donation Fields to Opportunity Fields](https://help.salesforce.com/s/articleView?id=sfdo.npsp_map_recurring_donation_fields_to_opp_fields.htm&release=264.0.0&type=5 "Learn how to map fields from Recurring Donation records to Opportunity records, so that NPSP copies the data to each new installment Opportunity.").

## Import Records

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note The field values in the Recurring Donation entry form are slightly different than what's stored in the database. For example, there is no Donor Type field on the Recurring Donation object. Review the Recurring Donation object schema before you build your import spreadsheet.

1. Prepare your Recurring Donation spreadsheet for import.
    
    1. If you don't want NPSP to create a future, open Opportunity for your Recurring Donations, include Disable First Installment = TRUE for all rows in your spreadsheet.
2. Import your Recurring Donation records. It's a good idea to import just a few records the first time so you can confirm that your data and field mapping is correct.
3. Prepare your Opportunity spreadsheet for import. Here are some important considerations:
    
    1. You only need to import past Opportunity records. NPSP automation takes care of future installment Opportunities.
    2. Decide if you want NPSP to create a default GAU when you import your Opportunity records. Check the Default Allocations Enabled setting in NPSP Settings.
4. Import your Opportunity records. It's a good idea to import just a few records the first time so you can confirm that your data and field mapping is correct.

## After You Import

1. In **NPSP Settings** | **Bulk Data Processes**, run the **Recurring Donations Batch** to update Recurring Donation rollup fields.