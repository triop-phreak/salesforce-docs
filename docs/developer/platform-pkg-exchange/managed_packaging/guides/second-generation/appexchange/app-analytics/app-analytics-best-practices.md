---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d23c908f175bf68602925ed929d3639174d62ce688324a579bb517e726f6ee4b
title: AgentExchange App Analytics Best Practices
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/managed_packaging/guides/second-generation/appexchange/app-analytics/app-analytics-best-practices.md
canonical_url: https://developer.salesforce.com/docs/platform/pkg2-dev/guide/app-analytics-best-practices.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a7a68a3730d3a027b8b5b733d615a602bf18b89ef749f05d94fd3b01010168b9
products:
  - AppExchange
---

# AgentExchange App Analytics Best Practices

To plan and maximize your AgentExchange App Analytics query strategy, follow our best practices. First, use file compression to reduce your data results file size. Second, schedule and automate your regular App Analytics queries. Third, plan, schedule, and automate catch-up queries to supplement your regular query data.

| Required Editions                                                                        |
| ---------------------------------------------------------------------------------------- |
| Available in: both Salesforce Classic and Lightning Experience                           |
| Available in: **Enterprise**, **Performance**, **Unlimited**, and **Developer** Editions |

- **[How Does AgentExchange App Analytics Data Flow?](https://developer.salesforce.com/docs/platform/pkg2-dev/guide/app-analytics-data-flow.md)**


    As your customers use your managed packages, they produce data. Their usage data is collected daily in our data lake from each Salesforce instance. Usage data arrives to our data lake throughout the day. From time to time, there can be data arrival delays. Also, data builds and timestamps vary by data type. For these reasons, to optimize your data retrieval, plan out your AgentExchange App Analytics query strategy.

- **[How Should I Plan My App Analytics Query Strategy?](https://developer.salesforce.com/docs/platform/pkg2-dev/guide/app-analytics-query-strategy.md)**


    Your detailed query strategy depends on the size and scope of your business and the data types that you’re querying.

- **[Recommendations](https://developer.salesforce.com/docs/platform/pkg2-dev/guide/app-analytics-recommendations.md)**


    Your query strategy varies based on your business size and scope. Also, your query strategy must adapt as your business grows. To stay current, follow our App Analytics query recommendations for small, medium, and large-sized partners.

- **[Where Do I Go for More Information About AgentExchange App Analytics Queries?](https://developer.salesforce.com/docs/platform/pkg2-dev/guide/app-analytics-more-information.md)**


    Questions are natural when you start automating your queries and planning your query strategy. To find a good solution when you have questions, review your code base and the size and skill of your development team.
