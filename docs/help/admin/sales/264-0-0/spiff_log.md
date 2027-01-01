---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c9158b68c9fea97141d707c16567d6a5704d88f261df307d7f4c95e0dd7a6de8
title: System Activity Log in Salesforce Spiff
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_log.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_log.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bf93d1fcc7a6bf1b3537edd307b3ad95f0863f73766e1d655ff8a00a3236e49a
description: Find version history for all your Salesforce Spiff payout rules, data filters, and variables and an audit trail for login attempts, team and user changes, plan and quota assignments, approvals, and adjustments.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# System Activity Log in Salesforce Spiff

Find version history for all your Salesforce Spiff payout rules, data filters, and variables and an audit trail for login attempts, team and user changes, plan and quota assignments, approvals, and adjustments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

From the Admin menu, select **System Activity Log**. The page has two tabs.

For each event, the log lists when the event occurred, the user who made the change, and the user's role. Each event also lists the objects and fields affected and changed values, if applicable. Manage the information shown in the log with these options.

- **Activity Log**. Browse and search individual system events. Each event shows a row number, the date and time it occurred, the user who made the change, and the user's role. Events also show the objects and fields affected and any changed values. Use the date and user filters to narrow the results. The log uses infinite scroll, so all matching records load as you scroll down.
- **Exports**. Create and manage bulk exports of log data as ZIP files for auditing, compliance, or record retention.

To export log data for a date range, apply filters on the **Activity Log** tab, then click **Export**. The export runs in the background and appears in the **Exports** tab when complete.

- **[Export System Activity Log Data](https://help.salesforce.com/s/articleView?id=sales.spiff_log_export_sal.htm&release=264.0.0&type=5)**  
    Export System Activity Log data as a ZIP file to support audits, compliance reviews, or long-term record retention outside of Salesforce Spiff.
- **[Download and Verify a System Activity Log Export](https://help.salesforce.com/s/articleView?id=sales.spiff_log_download_export.htm&release=264.0.0&type=5)**  
    Download a completed System Activity Log export and use the checksum to confirm that the file is complete and unaltered, which is required for compliance audits.
- **[Delete a System Activity Log Export](https://help.salesforce.com/s/articleView?id=sales.spiff_log_delete_export.htm&release=264.0.0&type=5)**  
    Remove a System Activity Log export you no longer need.
- **[Salesforce Spiff System Activity Log Events](https://help.salesforce.com/s/articleView?id=sales.spiff_log_events.htm&release=264.0.0&type=5)**  
    Get information about specific auditable events in the System Activity Log.