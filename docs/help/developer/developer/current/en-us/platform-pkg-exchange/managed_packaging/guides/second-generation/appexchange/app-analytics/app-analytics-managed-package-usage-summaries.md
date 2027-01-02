---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9a870d437ab94e93b65c4b4e5f1e30c991e7c03b57340d8fc8556ebd538289b0
title: Package Usage Summaries
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/managed_packaging/guides/second-generation/appexchange/app-analytics/app-analytics-managed-package-usage-summaries.md
canonical_url: https://developer.salesforce.com/docs/platform/pkg2-dev/guide/app-analytics-managed-package-usage-summaries.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 85c522f85da879fc9eaa509f6a3de395ae9a22ec6d24ecbbd785d4d8a8fe10e0
products:
  - AppExchange
---

# Package Usage Summaries

Package usage summaries provide high-level metrics by calendar month. Discover how many users access your package and which operations they perform.

**note:** AgentExchange App Analytics is subject to certain usage restrictions as described in the [AgentExchange Program Policies](https://www.salesforce.com/content/dam/web/en_us/www/documents/legal/Agreements/alliance-agreements-and-terms/salesforce-partner-program-policies.pdf).

AgentExchange App Analytics tracks UI, API-based, Lightning-based, and Apex operations and logs each CRUD operation on components and custom objects in packages. Events from sandbox, scratch, and trial orgs aren’t tracked in package usage summaries.

Partners and subscribers can access package usage data. Usage summaries become available at the beginning of the subsequent month. For example, you can get the usage summary for May at the beginning of June.

- ISV Partners can request monthly usage summaries using the AppAnalyticsQueryRequest in SOAP API from the license management org that owns the package.
- Subscribers can download usage summaries from Setup for any package that they installed that passed security review.

- **[Package Usage Summary Schema](https://developer.salesforce.com/docs/platform/pkg2-dev/guide/app-analytics-custom-object-summaries.md)**


    Use the package usage summary to discover how many users access your package and which operations they perform.
