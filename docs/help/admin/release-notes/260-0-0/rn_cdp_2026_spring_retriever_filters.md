---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bc0c17be1167c7f9c0f92ad7dfb9bb5f43bc2ef8d94292c30424c283a213eda0
title: Customize Retrievers with Advanced Filter Conditions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_cdp_2026_spring_retriever_filters.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_spring_retriever_filters.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8c5a2a99ce7c8eb120b41937eaa9debfd93700f9045e1572e419baa9bae7571d
description: Include custom logic, define multiple dynamic filters, and use the Like operator to define filter conditions in Einstein Studio for Retrievers. Retriever filter conditions now support more data types, such as Boolean and Date values. Previously, filter conditions supported only one dynamic filter and were limited to text and number data types.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Customize Retrievers with Advanced Filter Conditions

Include custom logic, define multiple dynamic filters, and use the Like operator to define filter conditions in Einstein Studio for Retrievers. Retriever filter conditions now support more data types, such as Boolean and Date values. Previously, filter conditions supported only one dynamic filter and were limited to text and number data types.

**Where:** This change applies to Data Cloud Developer, Enterprise, Performance, and Unlimited editions.

**When:** This feature is available starting in March 2026.

**Why:**Consider a scenario where your customers are asking questions about car mileage for different makes and models in a digital portal. You can define a combination of standard and multiple dynamic filter conditions, such as:

- 1\. Make Equal To {!$Make}
- 2\. Model Equal To {!$Model}
- 3\. ModelYear Greater Than 2000

You can then define a custom condition by using logic such as 1 AND (2 OR 3).

#### See Also

- [_Salesforce Help_: Create an Individual Retriever](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_retriever_create.htm&language=en_US)
- [_Salesforce Help_: Test a Retriever in Retriever Playground](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_retriever_test_create.htm&language=en_US)
- [_Salesforce Help_: Retriever Filters Reference](https://help.salesforce.com/s/articleView?id=data.c360_a_retriever_filter_reference.htm&language=en_US)