---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f4ae1a3bcc4f8fc0811becfe2a3fa700770cc77ef7a68ed2f4f2ec0b2046338b
title: Inventory Adjustment Batch Report
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_modules_batch_report.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_batch_report.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fb77f460d5dc0bb1ea58c911f31296c0ceac0950a8ced376aee9ce52485802ef
description: View ​​summarized changes to inventory quantities in Point of Sale CMS.
products:
  - Commerce
release: "264"
---
# Inventory Adjustment Batch Report

View ​​summarized changes to inventory quantities in Point of Sale CMS.

The **Inventory Batch Adjustment Report** summarizes the changes made to inventory quantities within specific batches. It can provide details such as the adjusted products, types of adjustments, before and after quantities, reason codes (if applicable), and user or system information.

## Accessing Report

- Go to **Inventory > Inventory Adjustment Batch**.
- Configure the search filter.
- Select **Search**.

## Adjustment Batch Details

You can view additional details (for example product information, reason code, and so on) of a specific batch by clicking **View Details** to the right.

## Posting Batch via CMS

While batches can be closed on the POS app, this can also be done on the CMS. For batches with a status of Closed, you have the option to manually post it in CMS and this updates all data from the batch accordingly. This can be done by clicking **Post Batch** in the Adjustment Batch Details. Posting a batch isn't revocable.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)

Important Only CMS User Roles with "Edit" permission for Inventory will be able to post batches.