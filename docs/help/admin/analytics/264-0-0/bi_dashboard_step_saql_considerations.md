---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a325f2362d8661d06854e294e8d33646221fae298945ae9230963f941a4ef838
title: Query Editor Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_dashboard_step_saql_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_step_saql_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9638f49b52c35c3f57600a0eff1b21629ca96f2c50598b3223fc25dd310ba995
description: Keep these considerations in mind when switching to the Query Editor to update a query.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Query Editor Considerations

Keep these considerations in mind when switching to the Query Editor to update a query.

- Column Names, Hidden Columns, Column Formatting, and Conditional Formatting:
    - Column enhancements that are done in the CRM Analytics interface aren't preserved when you switch to the Query Editor and must be reapplied. Examples include customizing column names, hiding redundant columns, formatting numeric columns, and conditional formatting based on a query.
- Projected Field Names and Subtotals
    - If you change a projected field name within the Query Editor, ensure that its corresponding projected subtotal field name is updated to match. Consistency between projected field names and their subtotal field names is crucial for accurate data representation and calculations.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_example.png)

Example In this example, Customer\_Name is updated to project Name. As a result, the Subtotal column name is dropped because it can't find Customer\_Name.

![SAQL query with unmatched projected column names.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboard_step_saql_considerations_2.png)

Update the corresponding projected subtotal field name to match.

![SAQL query with unmatched projected column names.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboard_step_saql_considerations.png)