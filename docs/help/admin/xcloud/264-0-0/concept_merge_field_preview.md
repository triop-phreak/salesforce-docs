---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: adea5f0070b5b9d903ba44864eab88064719fcc94f3d1773d25c66786f1c258e
title: Preview Surveys to View Merge Field Values
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/concept_merge_field_preview.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.concept_merge_field_preview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e430b0f7f29c4b2f0f59a506af70659f52b14de2f54306e4867bfc53b0a6eb73
description: Preview surveys to see how inserted data looks for participants.
products:
  - Feedback Management
  - Service Cloud
  - Cross Cloud
release: "264"
---
# Preview Surveys to View Merge Field Values

Preview surveys to see how inserted data looks for participants.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small editions"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Feedback Management - Starter and Feedback Management - Growth licenses</td></tr></tbody></table>

When you click **Preview** for a survey with merge fields, Survey Builder prompts you to select associated records and participant records. Merge fields insert field values from the selected records in preview. You can also enter values for custom variables.

Keep in mind these Survey preview considerations.

- Preview doesn't show org variables. Org variables resolve automatically in the published survey.
- You can't preview merge fields whose access level is System Context: Enforce record-level access or System Context: Ignore record-level access.