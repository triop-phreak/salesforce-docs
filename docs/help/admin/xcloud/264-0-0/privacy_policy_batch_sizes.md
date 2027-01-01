---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 90e98e316e89a688a6aa02c97e73b8d8d3e6393e7aa83c3556733f2d48c55e0f
title: Manage Batch Sizes for Privacy Policy Jobs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/privacy_policy_batch_sizes.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.privacy_policy_batch_sizes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b271e3ebb5c8a741a39f47c77374c18a702a0f5211d24e46ea976119a88a6727
description: Understand how batch sizes affect privacy policy job performance and when to adjust batch sizes to prevent system errors.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Manage Batch Sizes for Privacy Policy Jobs

Understand how batch sizes affect privacy policy job performance and when to adjust batch sizes to prevent system errors.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Privacy Center license.</td></tr></tbody></table>

Privacy Center processes policy jobs in batches of records. By default, the system processes 2,000 records per batch. While this default is efficient for standard operations, objects with complex relationships or heavy automation, such as Apex triggers, can exceed system limits. Common errors include System.DmlException or LIMIT\_EXCEEDED, which indicate that a transaction took too long or used too many resources.

To make sure that jobs complete successfully, manually reduce the batch size. Processing fewer records at a time reduces the system load for each transaction. Configure batch sizes when adding an object to a new policy or editing an existing policy. Because a small batch size can increase the total run time, incrementally adjust the value to find the best balance between stability and speed.

- **[Configure Privacy Policy Batch Sizes](https://help.salesforce.com/s/articleView?id=xcloud.privacy_policy_configure_batch_size.htm&release=264.0.0&type=5)**  
    Adjust the number of records processed per batch to optimize performance and avoid governor limit errors.