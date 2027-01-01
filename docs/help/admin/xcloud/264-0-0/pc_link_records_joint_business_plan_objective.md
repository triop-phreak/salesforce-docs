---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: da2d1cf6c08c10af6127622d4f64bf808d52022ba685b83beb53a11390f495c4
title: Link Records to a Joint Business Plan Objective
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/pc_link_records_joint_business_plan_objective.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.pc_link_records_joint_business_plan_objective.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 93dd83ea5d05938fc6172fa4306a1814e555a5bd6a49ca0a8cf11dd20e400e6c
description: Link records to a joint business plan objective to track the records that contribute to the objective’s calculated metric. Salesforce can link qualifying records automatically, or you can manage the linked records manually.
products:
  - Partner Cloud
  - Cross Cloud
release: "264"
---
# Link Records to a Joint Business Plan Objective

Link records to a joint business plan objective to track the records that contribute to the objective’s calculated metric. Salesforce can link qualifying records automatically, or you can manage the linked records manually.

## Automatic Linking

Turn on Automatic Qualifying Record Management for an objective to find and link qualifying records. A record qualifies when it meets all these conditions:

- The record is shared with at least one partner user associated with the joint business plan’s partner account.
- The record’s last modified date is within the objective’s start and end dates. Note the maximum duration allowed between start and end date is 90 days.
- The record meets the objective’s calculation definition.

Salesforce evaluates records asynchronously, so the objective’s metric can temporarily display zero while the first calculation is in progress. A daily scheduled process reevaluates automatically linked records and updates the objective when record details or sharing access change.

Salesforce automatically links up to 2500 qualifying records to an objective. If more than 500 records qualify, Salesforce selects the most recently updated records.

## Manual Linking

Manually link or unlink records only when you want to override automatic selection. For example, manually link a record that automatic selection doesn’t identify, or unlink an automatically selected record that you don’t want included in the objective.

Salesforce preserves your manual changes during future automatic evaluations:

- An automatically selected record that you manually unlink isn’t linked again automatically.
- A manually linked record isn’t removed by the daily automatic-selection process.
- Manually linked records don’t count toward the limit of 2500 automatically linked records.
- Manual selections remain in effect until a user changes them.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-partner_cloud-264-0-0-production-enus/54b25c0e-6536-4ff0-aadd-b2ecaa96092f/images/icon_note.png)

Note Manually linked records require manual deletion if conditions change, and the combined total of manual and automatic records cannot exceed 2,500 per objective.

When creating or editing an objective, you can select up to 50 records at a time. To add more, save your changes and reopen the objective for editing.