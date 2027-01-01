---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7d5b03716f2aec40d18693607375c52ca04a5bdbcb57bf1019d253d61bd2221d
title: Export Audit Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/export_audit_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.export_audit_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b2467cc745386aaca70a62ac8714cb8899e4e8a9dcc183c0d2ed8829f57e0605
description: You can modify the filter criteria and export up to 50,000 records from Audit Trail to a CSV file for archival, sharing, analysis, or compliance purposes.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Export Audit Records

You can modify the filter criteria and export up to 50,000 records from Audit Trail to a CSV file for archival, sharing, analysis, or compliance purposes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Professional</strong>, <strong>Starter</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. To export audit records, click ![Export icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-identity_verification-264-0-0-production-enus/d0e2b592-5026-4450-920e-b9ceeb7a8b39/identity_verification/images/audit_trail/audit_trail_export_icon.png).
2. Specify the audit records or logs that you want to export by selecting one of these options:
    
    - Logs from the past 24 hours
    - Currently filtered logs
    - Logs with custom filter
3. Click **Export**.
    
    - The maximum date range that you can specify to export records is 31 days.
    - Audit Trail supports a maximum of 20 exports in a Salesforce org per day.
    - You can continue working while the export happens in the background. When the export is complete, you receive an email notification.
4. Visit Audit Trail Export Dashboard to download or delete the exported CSV file.