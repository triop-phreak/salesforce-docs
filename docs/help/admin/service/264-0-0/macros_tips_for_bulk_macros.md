---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8f3047826d02daaa7f438d41759773d7f1ff41e372df044120c5e4d66d0fddf1
title: Tips for Creating Bulk Macros
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/macros_tips_for_bulk_macros.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.macros_tips_for_bulk_macros.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fca49b985e2079fe46f618de1160f2c4d072ed65d0d18d6539b7b6ba2c749cf3
description: The key to successfully using bulk macros is to select the right records to run the macro on. Support reps can filter the list views to identify which records to select.
products:
  - Service Cloud
release: "264"
---
# Tips for Creating Bulk Macros

The key to successfully using bulk macros is to select the right records to run the macro on. Support reps can filter the list views to identify which records to select.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

When you create a bulk macro, it’s a good practice to add an instruction that changes a field value on the record. Support reps can filter records in the list view based on the field value. Updating a field value lets support reps distinguish the records on which the macro has been run from the cases on which the macro hasn’t been run.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_example.png)

Example **Example:**

Suppose many customers open cases about the same issue in a short time. The support rep runs a bulk macro that sends an email to these customers to tell them that the company knows about the issue and is fixing it. But what happens two days later, when the support rep wants to run the bulk macro a second time on new cases about the same issue? In this situation, the support rep needs a way to differentiate old cases from new cases.

It’s helpful to add instructions to the macro that change a field value, because support reps often use filters to determine which cases to apply the macro to. This way, when the macro runs, it automatically updates the field value. Later on, when the support rep has new cases to respond to, the suppot rep can filter cases based on this field.