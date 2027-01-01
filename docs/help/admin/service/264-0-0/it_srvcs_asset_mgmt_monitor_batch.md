---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6efc90fd48a204ddfb99e18b351354855fd49f373140110bb15d59da935e2852
title: Monitor Batch Job Progress
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_asset_mgmt_monitor_batch.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_asset_mgmt_monitor_batch.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 01690b403a1e6e90ef859d7dc8e598417be6d3eb5d0017170d36951802a345b5
description: Track batch job progress and health to verify that high-volume asset transitions are complete. Review run details, inspect processed records, and isolate failures. Monitor background processes through Setup, notifications, or email.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Monitor Batch Job Progress

Track batch job progress and health to verify that high-volume asset transitions are complete. Review run details, inspect processed records, and isolate failures. Monitor background processes through Setup, notifications, or email.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

## Monitor Workflow Services Page

Check batch job progress from the admin configuration console.

1. From Setup, in Quick Find, enter Monitor Workflow Services, and select **Monitor Workflow Services**.
2. Select the batch job, and open the batch run instance.
3. View run status, processed records, and failures.

## Bell Notifications

Review automated system alerts to track background processing states.

1. When a batch job finishes, select **Notifications** in the header.
2. Select the notification link to view the list of processed assets.
3. Review run outcome for each asset, including completed, failed, or skipped statuses.

## Email and Slack Alerts

Monitor job completion from email or Slack.

To monitor jobs via email:

1. Open the automated email sent after job completion.
2. Select the direct link to view the run details.
3. Review asset status.

To monitor jobs via Slack, the batch job owner completes these steps.

1. Open Slack.
2. Review the message notification for the run details.