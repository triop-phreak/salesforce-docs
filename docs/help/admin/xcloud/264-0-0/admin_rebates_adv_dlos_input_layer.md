---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ec30604ece3e05f14117b258a802f068483439293a17bcb57916f2ee4a51788b
title: Input Layer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_rebates_adv_dlos_input_layer.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_adv_dlos_input_layer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 05eaa27d3cbbd76efce099baf7f288cd991a99698d5814e4efbf660310305a5f
description: Admins configure the Data Preparation DPE to populate these DLOs. Ensure the fields listed here are mapped correctly in the Transaction Journal datasource node and flow through all join nodes.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Input Layer

Admins configure the Data Preparation DPE to populate these DLOs. Ensure the fields listed here are mapped correctly in the Transaction Journal datasource node and flow through all join nodes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate and Accrual Management Advanced enabled.</td></tr></tbody></table>

## AccrualAndPayoutRuleIngest\_dll

   
| Label | API Name | Type | Description |
| --- | --- | --- | --- |
| ID | Id\_\_c | Text | Unique identifier for the rule ingest record |
| Usage Tag | UsageTag\_\_c | Text | Partitions records by business module |
| Reference Date | ReferenceDate\_\_c | Date | Operational date of the underlying transaction |
| Accrual And Payout Rule Meta Name | AccrualAndPayoutRuleMetaName\_\_c | Text | Links to the rule metadata record |
| Account | Account\_\_c | Text | Member account identifier |
| Product | Product\_\_c | Text | Product identifier |
| Source1 | Source1\_\_c | Text | Primary source system identifier |
| Source2 | Source2\_\_c | Text | Secondary source system identifier |
| Anchor1 | Anchor1\_\_c | Text | Custom aggregation dimension 1 |
| Anchor2 | Anchor2\_\_c | Text | Custom aggregation dimension 2 |
| Anchor3 | Anchor3\_\_c | Text | Custom aggregation dimension 3 |
| Date From | DateFrom\_\_c | Date | Start date of the accrual period |
| Date Thru | DateThru\_\_c | Date | End date of the accrual period |
| Effective Date | EffectiveDate\_\_c | Date | Effective date of the rule |
| Status | Status\_\_c | Text | Processing status of the record |
| Value | Value\_\_c | Number | Transaction value |
| Baseline Date From | BaselineDateFrom\_\_c | Date | Start of the baseline calculation window |
| Baseline Date Thru | BaselineDateThru\_\_c | Date | End of the baseline calculation window |
| Tier Date From | TierDateFrom\_\_c | Date | Start date for tier evaluation |
| Tier Date Thru | TierDateThru\_\_c | Date | End date for tier evaluation |
| Last Modified | LastModified\_\_c | DateTime | Timestamp of last record update |
| Sfdc Organization ID | SfdcOrganizationId\_\_c | Text | Org identifier for multi-tenant isolation |

## AccrualAndPayoutTierIngest\_dll

   
| Label | API Name | Type | Description |
| --- | --- | --- | --- |
| ID | Id\_\_c | Text | Unique identifier for the tier ingest record |
| Accrual And Payout Rule Ingest | AccrualAndPayoutRuleIngest\_\_c | Text | Links to the parent rule ingest record |
| From Value | FromValue\_\_c | Number | Minimum threshold for this tier |
| To Value | ToValue\_\_c | Number | Maximum threshold for this tier |
| Value | Value\_\_c | Number | Benefit rate or amount for this tier |
| Usage Tag | UsageTag\_\_c | Text | Partitions records by business module |
| Sfdc Organization ID | SfdcOrganizationId\_\_c | Text | Org identifier for multi-tenant isolation |

## AccrualAndPayoutInputDayIngest\_dll

   
| Label | API Name | Type | Description |
| --- | --- | --- | --- |
| ID | Id\_\_c | Text | Unique identifier for the day ingest record |
| Last Modified | LastModified\_\_c | DateTime | Timestamp of last record update |
| Sfdc Organization ID | SfdcOrganizationId\_\_c | Text | Org identifier for multi-tenant isolation |
| Product | Product\_\_c | Text | Product identifier |
| Account | Account\_\_c | Text | Member account identifier |
| Anchor1 | Anchor1\_\_c | Text | Custom aggregation dimension 1 |
| Anchor2 | Anchor2\_\_c | Text | Custom aggregation dimension 2 |
| Anchor3 | Anchor3\_\_c | Text | Custom aggregation dimension 3 |
| Input Date | InputDate\_\_c | Date | Activity date of the transaction |
| Code | Code\_\_c | Text | Input type code |
| Value | Value\_\_c | Number | Transaction value for this day |