---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 805ad0a13aa7bee317972b4644230f2b6a1f77a18bea86e873287b5588645a64
title: Recommendations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/managed_packaging/guides/second-generation/appexchange/app-analytics/app-analytics-recommendations.md
canonical_url: https://developer.salesforce.com/docs/platform/pkg2-dev/guide/app-analytics-recommendations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: faee4f5971dc974ee51ddbfd8bbea719d93c14632f69c8c9c121416e8a84ce72
products:
  - AppExchange
---

# Recommendations

Your query strategy varies based on your business size and scope. Also, your query strategy must adapt as your business grows. To stay current, follow our App Analytics query recommendations for small, medium, and large-sized partners.

| Required Editions                                                                        |
| ---------------------------------------------------------------------------------------- |
| Available in: both Salesforce Classic and Lightning Experience                           |
| Available in: **Enterprise**, **Performance**, **Unlimited**, and **Developer** Editions |

**note:** In the unlikely event of data delays, we regenerate data for log events that happened up to 30 days in the past. To ensure that you consistently retrieve the most complete data, we recommend that you schedule catch-up queries that look back 30 days.

- **[Small-Sized Partners](https://developer.salesforce.com/docs/platform/pkg2-dev/guide/app-analytics-recommendations-small.md)**


    Small-sized partners have manageable subscriber bases and one or two managed packages. A small partner’s total daily usage data across all managed packages is 5 GB or less. Also, small partner’s queries complete well under the 15-minute processing time limit.

- **[Medium-Sized Partners](https://developer.salesforce.com/docs/platform/pkg2-dev/guide/app-analytics-recommendations-medium.md)**


    Medium-sized partners have bigger subscriber bases and about six managed packages. A medium-sized partner’s total daily usage data across all managed packages is at or just over 20 GB. Also, this partner’s queries approach or hit the 15-minute processing time limit.

- **[Large-Sized Partners](https://developer.salesforce.com/docs/platform/pkg2-dev/guide/app-analytics-recommendations-large.md)**


    Large partners have large subscriber bases and many managed packages. A large partner’s total daily data usage is more than 20 GB. Sometimes a large partner’s data from just one managed package is larger than the 20-GB daily limit. Also, large partners often must create a smaller time range for each query to complete in under the 15-minute processing time limit.
