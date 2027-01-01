---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 204f71722f89b63bed635fdb9924aec0afd773215bdd34590b544fe55e507248
title: Organize and Find Records Easily with Personal Labels
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/sales_core_record_labels.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.sales_core_record_labels.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e3cb5356f794f79c2e9d3e4904df510945b08f6843985988d4d7ef5d5e87d85c
description: Apply your own labels to records to help you organize, track, and find the records you need quickly and easily. Add labels to records related to a region, project, campaign, or anything else that helps keep work organized. Labels that you add to records are separate from labels added to To Do List items.
products:
  - Sales Cloud
release: "264"
---
# Organize and Find Records Easily with Personal Labels

Apply your own labels to records to help you organize, track, and find the records you need quickly and easily. Add labels to records related to a region, project, campaign, or anything else that helps keep work organized. Labels that you add to records are separate from labels added to To Do List items.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Professional</strong>, <strong>Unlimited</strong> editions</td></tr></tbody></table>

When you add labels to records, you can quickly view all records with a specific label, as well as the list of labels you've created. Each user creates and manages their own set of labels.

When your Salesforce admin adds the My Labels component to record page layouts, you can see the labels you've added to a record.

![The My Labels component on a contact record.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/sales_core/sales_core_record_labels_rl.png)

View the list of labels you've created on the Labels home page.

![The Labels home page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/sales_core/sales_core_record_labels_oh.png)

On a label's record page, view the list of records with the label assigned.

![A label record showing the Record Assignments list.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/sales_core/sales_core_record_labels_rh.png)

You can add labels to records on these objects.

- Account
- Cadence
- Cadence Step Tracker
- Call Script
- Campaign
- Contact
- Case
- Email Template
- Lead
- Opportunity
- Orchestration Work Item
- Task
- Custom objects

Personal labels added to records are separate from Topics, which other users can see.

Each user can create up to 20 labels per object and a total of up to 200 labels. Users can assign each label to up to 500 records. Record labels are separate from To Do List item labels, which are limited to 10 per user. Labels don't count against your organization's data storage limits.

The Label object can't be edited with the Object Manager. The page layout for label records also isn't editable.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_note.png)

Note Standard user profiles include access to the Label object. If you use custom profiles, to ensure users have access to both record labels and To Do List labels, add access to the Label object.