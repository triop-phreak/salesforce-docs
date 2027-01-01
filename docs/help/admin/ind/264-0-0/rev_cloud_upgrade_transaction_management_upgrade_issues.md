---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 381997d980c62c2cb00624d726bf2f009b0f5f3cee1ff530d3030f9ab501c61d
title: Transaction Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_cloud_upgrade_transaction_management_upgrade_issues.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_cloud_upgrade_transaction_management_upgrade_issues.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ecd12ac3a71eb35142c30522cf1ed349671b984ca718ba272aaba45f0b55181f
description: If you've enabled Transaction Management before Winter '27, understand these limitations to maintain business continuity.
products:
  - Revenue Cloud
release: "264"
---
# Transaction Management

If you've enabled Transaction Management before Winter '27, understand these limitations to maintain business continuity.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

## Asset Time Zone Requires Additional Setup After Upgrade

After your Salesforce org upgrades to Winter ’27, to use the Asset Time Zone feature, turn on field-level security for `AssetStatePeriod.StartEndTimeZone` and sync the context definition. Syncing the context definition automatically updates the field mapping. This feature requires no manual mapping.

For assets created before the upgrade, if you’re using the Asset Time Zone feature, populate `AssetStatePeriod.StartEndTimeZone` with the time zone value used during the new sale.

If `AssetStatePeriod.StartEndTimeZone` isn’t populated, same-day amendments and renewals can result in a time zone discrepancy and cause the Order to Asset process to fail. To avoid this issue, populate `AssetStatePeriod.StartEndTimeZone` with the time zone value used during the new sale.

## ARC Flow Review Required to Use Backdating

To use backdating on amendments, renewals, and cancellations (ARC) for quotes and orders, after your Salesforce org upgrades to Winter ’27, you have two options:

- Use the latest version of the ARC Salesforce Flow based on the Salesforce Flow Template 'Amend, Renew, and Cancel Assets'.
- Review the updated Salesforce Flow Template 'Amend, Renew, and Cancel Assets'. After the Amend logic branch, we removed a step that validates that the start date is today. Remove that step in your ARC flow.

## Edit Mode Tabbing Issue in Managed Asset Viewer, Transaction Line Editor, and Sales Transaction Line Editor

After your Salesforce org upgrades to Winter '27, the keyboard tab key doesn’t work as expected while in Edit mode in the Managed Asset Viewer, Transaction Line Editor, and Sales Transaction Line Editor. This problem is an accessibility (a11y) regression issue that affects users who rely on the tab key to navigate between cells.

As a workaround, use the Esc key to leave Edit mode, then use the arrow keys to navigate.