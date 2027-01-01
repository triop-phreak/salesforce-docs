---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 00a16fbb649064f4ebdb4aa47eb851c31bb2e7abe154ed9b423c4bcb69ee01b5
title: Advanced Rebate and Accrual Pre-Processing - Data Preparation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_rebates_adv_dpe_data_preparation.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_adv_dpe_data_preparation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0c84c331c2d7b7948594c01f2e2b57cde0abe6812342a8695e77c03e864f8a77
description: The Data Preparation DPE combines the Rule Meta records from Rule Configuration DPE with the active member list and the April 2026 accrual period. For each member–rebate type–period combination, it creates a Rule Ingest record that defines the applicable date range and a Tier Ingest record for each benefit tier within that range.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Advanced Rebate and Accrual Pre-Processing - Data Preparation

The Data Preparation DPE combines the Rule Meta records from Rule Configuration DPE with the active member list and the April 2026 accrual period. For each member–rebate type–period combination, it creates a Rule Ingest record that defines the applicable date range and a Tier Ingest record for each benefit tier within that range.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate and Accrual Management Advanced enabled.</td></tr></tbody></table>

Rule Ingest records for April 2026, AMER Program:

  
| Member | Rebate Type | Period |
| --- | --- | --- |
| NovaTech | Volume-Based | Apr 1–Apr 30, 2026 |
| NovaTech | Revenue-Based | Apr 1–Apr 30, 2026 |
| GlobalMed | Volume-Based | Apr 1–Apr 30, 2026 |
| GlobalMed | Revenue-Based | Apr 1–Apr 30, 2026 |

Rule Ingest records for April 2026, APAC Program (one set per product per member):

   
| Member | Rebate Type | Product | Period |
| --- | --- | --- | --- |
| Rayler | Volume-Based | Radius | Apr 1–Apr 30, 2026 |
| Rayler | Revenue-Based | Radius | Apr 1–Apr 30, 2026 |
| Rayler | Volume-Based | Spectra | Apr 1–Apr 30, 2026 |
| Rayler | Revenue-Based | Spectra | Apr 1–Apr 30, 2026 |
| SunriseRetail | Volume-Based | Radius | Apr 1–Apr 30, 2026 |
| SunriseRetail | Revenue-Based | Radius | Apr 1–Apr 30, 2026 |
| SunriseRetail | Volume-Based | Spectra | Apr 1–Apr 30, 2026 |
| SunriseRetail | Revenue-Based | Spectra | Apr 1–Apr 30, 2026 |

For each Rule Ingest record, one Tier Ingest record is created for each applicable benefit tier.

For NovaTech on Revenue-Based:

     
| Member | Rebate Type | Tier | From Quantity | To Quantity | Rate |
| --- | --- | --- | --- | --- | --- |
| NovaTech | Revenue-Based | Tier 1 | 0 | 100 | 2% |
| NovaTech | Revenue-Based | Tier 2 | 100.01 | 200 | 3% |

For Rayler on Volume-Based, Radius — total quantity is 70 units, which stays within Tier 1:

      
| Member | Rebate Type | Product | Tier | From Quantity | To Quantity | Rate |
| --- | --- | --- | --- | --- | --- | --- |
| Rayler | Volume-Based | Radius | Tier 1 | 0 | 100 | $2/unit |

No Tier 2 record is created for Rayler's Radius because the total quantity of 70 units does not exceed 100.