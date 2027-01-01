---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 280c03f321b46c1ee691882f6a477ae133f5f1e3048df9829df41a1fac9f4325
title: "Einstein Discovery for Reports: Limits and Allocations"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/ri_limits_considerations_allocations.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.ri_limits_considerations_allocations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 754293dc5c943f96517fc18be5241dbb0ab05301a916b6c10c2ffcc744577765
description: Learn about the limits, allocations, and considerations for Einstein Discovery for Reports.
products:
  - Cross Cloud
release: "264"
---
# Einstein Discovery for Reports: Limits and Allocations

Learn about the limits, allocations, and considerations for Einstein Discovery for Reports.

## Limits

 
| Limit | Number |
| --- | --- |
| Maximum number of report rows analyzed | 500,000 |
| Minimum number of report rows required for an analysis | 50 |
| Maximum number of report columns analyzed | 50 |
| Minimum number of report columns required for an analysis | 2 |

## Allocations

 
| Allocation | Number |
| --- | --- |
| Maximum number of EDR analysis creations per person per day | 50 |
| Maximum number of EDR analysis creations per org per day | 1,000 |
| Maximum number of concurrent EDR analyses per org | 10 |

If you have questions about your allocations, contact your Salesforce representative.

## Considerations

Time fields aren't supported.

## Usage Statistics

Einstein monitors usage statistics in real time. To learn more, see [Monitor Usage Statistics for Einstein Discovery for Reports](https://help.salesforce.com/s/articleView?id=analytics.ri_admin_usage.htm&release=264.0.0&type=5 "Einstein Discovery for Reports monitors usage statistics in real time. You can view the usage statistics in your org.").

#### See Also

- [Monitor Usage Statistics for Einstein Discovery for Reports](https://help.salesforce.com/s/articleView?id=analytics.ri_admin_usage.htm&release=264.0.0&type=5 "Einstein Discovery for Reports monitors usage statistics in real time. You can view the usage statistics in your org.")
- [Report Tips for Einstein Discovery for Reports](https://help.salesforce.com/s/articleView?id=analytics.ri_report_tips.htm&release=264.0.0&type=5 "Consider these tips to optimize your report analysis. To learn more, see Einstein Discovery for Reports: Limits and Allocations.")