---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f5d2448dc0c609fd78afe6373003f8aac9fff5e6e7f35af153b9954ae8349070
title: Data Detect Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/data_detect_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.data_detect_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 79e7988185185cf66f1107a6eb0caf8ae9079d1508133d5012a79669dae1b272
description: Here are suggestions for improving your organization’s security posture around sensitive information handling.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Data Detect Considerations

Here are suggestions for improving your organization’s security posture around sensitive information handling.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Available in:</strong> <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> editions with the Salesforce Shield or Data Detect Licenses.</td></tr></tbody></table>

- As you create a policy to scan, know your limits. These limits include no account objects in person account enabled orgs, or fields other than text, Long Text, Long Text Area, Text (Encrypted), and rich text.
- To successfully view scan results for fields using Classic Encryption, you must have the View Encrypted Data permission. Because encrypted data must be processed differently than standard data, scanning these fields takes longer. Including encrypted fields in a scan configuration can increase the total scan duration by approximately one-and-a-half times.
- Make careful selections to establish a more targeted scan and quicker results. Several factors determine scan time. For example, how many records, fields, and sensitive data categories you select in your policy. Plus any custom patterns or keywords you've added.
- Make sure that your custom (REGEX) patterns are optimized, otherwise the scans can fail, or take a long time to run.
- Note the length of each pattern or custom keyword, as the maximum length is 255 characters.
- If available, make policy exclusions. These exclusions can be for fields that you know are meant to have sensitive data for your business needs.
- Selecting a random duration in the past to get a sample of the data within your objects and fields can help you understand where sensitive data resides.