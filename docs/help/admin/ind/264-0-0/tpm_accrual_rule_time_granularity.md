---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1a944cba5c416d2e0c046590e8a2900e3392154cf41e08a770156a10d4de1806
title: "Example: Accrual Rule Time Granularity"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_accrual_rule_time_granularity.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_accrual_rule_time_granularity.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8d27a7df813a1efda485447cc2cb7e63ba7fd1ad7238a8dfde5e42cfb7815c74
description: Understand how the system distributes accrual amounts when you select Total or Period as the accrual rule time granularity for a tactic.
products:
  - Consumer Goods
release: "264"
---
# Example: Accrual Rule Time Granularity

Understand how the system distributes accrual amounts when you select Total or Period as the accrual rule time granularity for a tactic.

The accrual rule time granularity determines whether the system uses a single KPI value across the entire tactic time frame or applies individual period values. The system behavior for granularity depends on the calculation method that you select for the accrual. These examples show three common business scenarios for these granularity types.

## Scenario 1: Dynamic

The system multiplies the accrual amount by the actual daily volume.

Rule Definition: A 3-week promotion has these weekly rates: Week 1 is 0.1, week 2 is 0.2, and week 3 is 0.3. The average (total) is 0.2.

   
| Granularity | week 1 calculation | Week 2 calculation | week 3 calculation |
| --- | --- | --- | --- |
| Total | 0.2 x actuals | 0.2 x actuals | 0.2 x actuals |
| Peroid | 0.1 x actuals | 0.2 x actuals | 0.3 x actuals |

The system applies either the average rate to all actuals or the specific weekly rate to the actuals within that week.

## Scenario 2: Lump Sum (Start Date)

The system accrues the entire amount on the first day of the tactic or period.

Rule Definition: A promotion has a planned spend (KPI value) of 10 per week for 3 weeks: Week 1 is 10, Week 2 is 10, and Week 3 is 10. The total is 30.

  
| Granularity | Accrual timing | accrued amount |
| --- | --- | --- |
| Total | First day of the tactic | 30 |
| Period | First day of each week | 10 per week |

## Scenario 3: Lump Sum (Equal Day Distribution)

The system distributes the accrual amount equally across all days of the tactic or period.

Rule Definition: A promotion has these values: Week 1 is 10, Week 2 is 20, and Week 3 is 30. The total is 60.

 
| Granularity | distribution logic |
| --- | --- |
| Total | 60 is split equally over all days in the 3-week window |
| Period | 10 is split over Week 1 days; 20 over Week 2 days; 30 over Week 3 days |