---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2add503324d251584cf26a2174fb2a7ade9c67a2be92303caae1bd7faf32d94c
title: Configure an Accounting Set for Fundraising
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/asl_configure_an_accounting_set_for_fundraising.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.asl_configure_an_accounting_set_for_fundraising.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b0c9f53d576c0dd0529714b08db0676b53ddca62e82b12be0256ba7ad1f496b3
description: For organizations raising funds through gifts that are designated for different purposes, it's important to track incoming gifts and their designations to make sure they accurately reconcile with finance systems. For gifts that are expected to arrive in the future that have legal contracts, revenue is also expected to be booked in advance. There's a requirement for accurate creation, adjustment, and exporting of ledger entries.
products:
  - Education
  - Cross Cloud
release: "264"
---
# Configure an Accounting Set for Fundraising

For organizations raising funds through gifts that are designated for different purposes, it's important to track incoming gifts and their designations to make sure they accurately reconcile with finance systems. For gifts that are expected to arrive in the future that have legal contracts, revenue is also expected to be booked in advance. There's a requirement for accurate creation, adjustment, and exporting of ledger entries.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="REQUIRED EDITIONS AND USER PERMISSIONS"><caption>REQUIRED EDITIONS AND USER PERMISSIONS</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Accounting Subledger</td></tr></tbody></table>

 
| User Permissions Needed |   |
| --- | --- |
| To set up accounting sets: | Manage Accounting Subledger |

Mary is a Gift Manager at Hunger No More International. She receives one-time gift payments, as well as gift commitments such as recurring donations, pledges, or grants. She needs a solution to accomplish these goals:

- Designate revenue from one-time gift transactions according to donor preferences.
- Accurately designate revenue from incoming transactions that fulfill gift commitments according to agreements with the donors.
- Adjust designations if a formal or legal gift commitment is overpaid or underpaid, and manage write-offs if the gift commitment is underpaid.
- Accurately reflect all transaction designation data in ledger entries and export them to the Finance and Accounting systems.

Mary uses Accounting Subledger (ASL) to unify her fundraising and finance systems and ensure consistent revenue data in both systems. Follow Mary as she configures an accounting set to generate financial records that reflect gift transaction designations. These gift transaction designations allow gift transactions to be allocated to one or more gift designations, which are financial allocations in Fundraising.

Requirement

- Ensure that the Gift Transaction, Gift Transaction Designation, and Gift Designation objects are present in the system and accessible to the user, with Fundraising enabled in the org.

1. Plan your accounting set field mapping by filling out this table.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-accounting_subledger-264-0-0-production-enus/5fb449a3-815e-4c33-8afd-0b051df8ddc3/images/icon_note.png)
    
    Note Mary mapped the fields based on the objects in the Fundraising Add-on. However, you can map any standard or custom object that you use to track revenue-generating records.
    
        
    | Transaction Journal Field | Type | Gift Transaction Field (Primary Object) | Gift Transaction Designation Field (Secondary Object) | Gift Designation Field (Fund Object) |
    | --- | --- | --- | --- | --- |
    | Amount | Currency | Current Amount | Amount | \- |
    | Committed Date | Date | \- | \- | \- |
    | Generate Expected Revenue/Expense | Checkbox | IF(ISPICKVAL(GiftCommitment.FormalCommitmentType, "Written"), TRUE, FALSE) | \- | \- |
    | Transaction Date | Date | Transaction Completion Date | \- | \- |
    | Check/Reference Number | Text | Payment Identifier | \- | \- |
    | Payment is Paid | Checkbox | Paid | \- | \- |
    | Written-Off | Checkbox | Written-Off | \- | \- |
    | Payment Scheduled Date | Date | Transaction Due Date | \- | \- |
    | Payment Paid Date | Date | Transaction Completion Date | \- | \- |
    | Payment Method | Text | Payment Method | \- | \- |
    | Fund Name | Text | \- | \- | Name |
    
    ![Screenshot of the Accounting Sets page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-accounting_subledger-264-0-0-production-enus/5fb449a3-815e-4c33-8afd-0b051df8ddc3/accounting_subledger/images/asl_fr_cookbook_1.png)
2. From the management settings for the objects with the fields to map to transaction journal records, go to Fields & Relationships.
    
    - For each field in the table, confirm that your custom object has a field of a type that matches the corresponding transaction journal field. For example, the field to map to Committed Date must be a date type.
    - If a custom object is missing a required field, or has a field of a different type, create a custom field. See [Manage Custom Objects](https://help.salesforce.com/s/articleview?id=platform.dev_objectedit.htm&type=5).
    - If the platform objects are being used, to track accrued or booked revenue, add a custom field to the primary object to map to Generate Expected Revenue/Expense (see Gift Transaction field for this in the table above). the formula
3. From Setup, in the Quick Find box, enter Accounting Sets, and then select **Accounting Sets**.
4. Click **New**.
5. Fill these fields.
    
    ![Screenshot of a new accounting set with completed fields.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-accounting_subledger-264-0-0-production-enus/5fb449a3-815e-4c33-8afd-0b051df8ddc3/accounting_subledger/images/asl_fr_cookbook_2.png)
    
     
    | Field | Value |
    | --- | --- |
    | Name | Enter the name of your accounting set. In this setup, Mary calls it Incoming Gift Transactions. |
    | Number of Objects | Select **3 Object Model**. |
    | Primary Object | Select a transaction object. In this setup, Mary uses the Gift Transaction object. |
    | Secondary Object | Select the child object of the primary object. In this setup, Mary uses the Gift Transaction Designation object. |
    | Fund Object | Select the object for the fund that stores transactions. In this setup, Mary uses the Gift Designation object. |
6. Click **Next**.
7. Using the table that you filled out in step 1, select values on the New Accounting Set page, and then click **Next**. Here's what Mary's mappings look like for each object.
    
    ![Screenshot of the edit accounting set window with completed fields.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-accounting_subledger-264-0-0-production-enus/5fb449a3-815e-4c33-8afd-0b051df8ddc3/accounting_subledger/images/asl_fr_cookbook_3.png)
    
    ![Screenshot of the new accounting set window with completed fields.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-accounting_subledger-264-0-0-production-enus/5fb449a3-815e-4c33-8afd-0b051df8ddc3/accounting_subledger/images/asl_fr_cookbook_4.png)
8. Fill these fields, and then save your changes.
    
    ![Screenshot of a new accounting set with values for Accounting Set Type and Accounting Record Start Date fields.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-accounting_subledger-264-0-0-production-enus/5fb449a3-815e-4c33-8afd-0b051df8ddc3/accounting_subledger/images/asl_fr_cookbook_5.png) ![Screenshot of a new accounting set with values for Default Accrued Account Code and Default Write Off Account Code fields.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-accounting_subledger-264-0-0-production-enus/5fb449a3-815e-4c33-8afd-0b051df8ddc3/accounting_subledger/images/asl_fr_cookbook_6.png)
    
     
    | Field | Value |
    | --- | --- |
    | Accounting Set Type | Select **Revenue**. |
    | Accounting Record Start Date | Select the earliest date that you want Accounting Subledger to process the records from. |
    | Default Accrued Account Code | Enter the name of the Gift Designation to use for future payments. |
    | Default Write Off Account Code | Enter the name of the Gift Designation to use for refunds. |
9. On the Accounting Sets page, next to the accounting set that you created, click ![Icon for the actions menu.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-accounting_subledger-264-0-0-production-enus/5fb449a3-815e-4c33-8afd-0b051df8ddc3/resources-product/images/show_more_actions_icon.png), and then select **Activate**.
    
    ![Screenshot of the Accounting Sets page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-accounting_subledger-264-0-0-production-enus/5fb449a3-815e-4c33-8afd-0b051df8ddc3/accounting_subledger/images/asl_fr_cookbook_7.png)

SEE ALSO:

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-accounting_subledger-264-0-0-production-enus/5fb449a3-815e-4c33-8afd-0b051df8ddc3/images/icon_important.png)

Important After you create your accounting sets, you can run the ASL job. Make sure that you give Fundraising access to the Integration User before run the job.

[Accounting Subledger Jobs](https://help.salesforce.com/s/articleView?id=sfdo.asl_jobs.htm&release=264.0.0&type=5 "Accounting Subledger jobs generate transaction journal records. Configure and run these jobs manually or on a defined schedule.")