---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 990b28697f00d9f8c96eee3b31b72e2161bff151dc51068cb6036c16cceb03b1
title: Rate Management Limits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rm_rate_mngmnt_limits.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rm_rate_mngmnt_limits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 48a14ee5b3a935af68d93f7d9ec32616988bdba1edcfb2a6fd93ca83407ae3b2
description: Review the default limits for Rate Management components and their usage. To modify the set default values, ask your Salesforce admin to raise a support ticket.
products:
  - Revenue Cloud
release: "264"
---
# Rate Management Limits

Review the default limits for Rate Management components and their usage. To modify the set default values, ask your Salesforce admin to raise a support ticket.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license</a></td></tr></tbody></table>

## Rating Procedures

   
| Value | Default | Minimum | Maximum |
| --- | --- | --- | --- |
| The duration that a rating procedure can remain active | 10000 milliseconds | 1000 milliseconds | 60000 milliseconds |
| The duration that a rating element can remain active | 5000 milliseconds | 4 milliseconds | 10000 milliseconds |
| The number of rating elements in a rating procedure | 70 | 2 | 100 |
| The number of active decision tables in an org | 50 | 0 | 1000 |
| The maximum number of simultaneous lookup inputs allowed per HBPO-based decision table | 1000 | 1 | 8000 |

## Rating Discovery Procedures

   
| Value | Default | Minimum | Maximum |
| --- | --- | --- | --- |
| The duration that a rating discovery procedure can remain active | 10000 milliseconds | 1000 milliseconds | 60000 milliseconds |
| The duration that a rating discovery element can remain active | 5000 milliseconds | 4 milliseconds | 10000 milliseconds |
| The number of rating discovery elements in a rating discovery procedure | 50 | 1 | 100 |
| The number of active decision tables in an org | 40 | 0 | 1000 |
| The maximum number of simultaneous lookup inputs allowed for an org’s HBPO-based decision tables of the usage type Rating Discovery | 2000 | 1 | 8000 |

## Rate Card Entries

 
| Value | Limit |
| --- | --- |
| The number of rate card entries | 1200 |
| The number of adjustment records associated with tier rate card entries | 3000 |

## Other Limitations

- Rate Management isn’t supported on mobile devices.
- Rate Management objects don't support the creation of records in Data Cloud.
- Rate Management doesn't support CSV-based decision tables and decision matrices.
- Attribute-based rate cards aren't supported in Usage Selling and Consumption Management. Avoid creating attribute-based rate cards or related customizations.