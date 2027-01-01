---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3e053ff44b50a767a8a1c55aa8a482360f5975ad45acd5827dee3d957675a65c
title: Prerequisites for Managing Member Transactions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/loyalty_journal_prerequisities.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.loyalty_journal_prerequisities.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8521a1161d46674996e1f9ba4c4f1058989156edf1d5063a32f01ccb02bcd843
description: You must complete certain prerequisites before you set up processes that involve managing points and transactions.
products:
  - Loyalty Management
release: "264"
---
# Prerequisites for Managing Member Transactions

You must complete certain prerequisites before you set up processes that involve managing points and transactions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Loyalty Management</td></tr></tbody></table>

## Journal Types

Before you set up processes that involve crediting points, debiting points, and canceling transactions, make sure that these journal type records are available in the org.

- Accrual
- Accrual Reversal
- Manual Points Adjustment
- Points Expiration
- Qualifying Points Reset
- Redemption
- Redemption Reversal

See [Journal Types and Subtypes](https://help.salesforce.com/s/articleView?id=xcloud.journal_type_subtype.htm&language=en_US).

## Journal Reason Types

Make sure that these journal reason type values are available for one or more picklist values in the Journal Reason field on the Transaction Journal object.

 
| JOURNAL REASON TYPE | BUSINESS REQUIREMENT |
| --- | --- |
| RedemptionReversal | Used in transactions that credit points back to members for canceled redemptions. |
| AccrualReversal | Used in transactions that debit points from members' point balance for canceled accruals. |
| ManualPointsAdjustment | Used in transactions that credit points to or debit points from members for points adjustments. |

If the journal reason types aren't available in the org, admins can't configure automated processes that cancel transactions or adjust member points. The journal reason types also enable sales reps to manage member requests related to transaction cancellations and points adjustments.

If any of these Journal Reason Types aren't available as a picklist value in the Journal Reason field, add the picklist value with the corresponding API name. See [JournalReason](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/sforce_api_objects_journalreason.htm).