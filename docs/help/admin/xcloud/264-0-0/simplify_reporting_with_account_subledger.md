---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 14a69a6d7f52d414a4a073aeaff02a14b83528f16ad76c71ee8fd196327fd6ff
title: Simplify Reporting with Accounting Subledger
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/simplify_reporting_with_account_subledger.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.simplify_reporting_with_account_subledger.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 504925adcf12416555516e4c1fecdb2dbf3f1da1306d3dc5e31fc823d1fad9dd
description: Improve your financial reporting by extending Accounting Subledger functionality to include rebate and incentive records. By integrating with Accounting Subledger, you can generate debits and credits within Salesforce, eliminating manual exports and data reconciliation in separate spreadsheets.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Simplify Reporting with Accounting Subledger

Improve your financial reporting by extending Accounting Subledger functionality to include rebate and incentive records. By integrating with Accounting Subledger, you can generate debits and credits within Salesforce, eliminating manual exports and data reconciliation in separate spreadsheets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate Management, Ship and Debit Process Management, Price Protection, or Stock Rotation enabled.</td></tr></tbody></table>

## Automate Financial Tracking

Manufacturers require accurate and timely financial reporting for their rebate programs. By integrating with Accounting Subledger, bridge the gap between rebate operations and your general ledger by automatically recording fund disbursements as journal entries. Accounting sets map CRM financial information from your rebate records to an accounting friendly format, allowing admins to format data once and map it to multiple accounting systems.

This automated process allows you to:

- Automate Journal Entries: Generate debits and credits directly within Salesforce to maintain a clear audit trail.
- Reduce Manual Effort: Eliminate the need for manual data reconciliation in separate spreadsheets before forwarding data to accounting.

## Configuration and Supported Entities

For Accounting Subledger integration, map these Rebate Management objects to the Accounting Subledger.

- Rebate Claims: Track the initial financial liability when a claim is submitted.
- Rebate Program Member Payouts: Record the finalized amount calculated for a specific period.
- Rebate Payments: Capture the actual disbursement of funds to the partner.

For detailed information on configuring accounting subledger, see[Set Up Accounting Subledger](https://help.salesforce.com/s/articleView?id=sfdo.asl_setup.htm&language=en_US&type=5).