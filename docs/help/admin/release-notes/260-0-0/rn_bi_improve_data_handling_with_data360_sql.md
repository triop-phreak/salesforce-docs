---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5fceb6976f4fec6b7ea562e714a0407516122052e4d66f96b86702c71e3aeae0
title: Speed Up Queries and Improve Data Handling with Data 360 SQL (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_bi_improve_data_handling_with_data360_sql.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_bi_improve_data_handling_with_data360_sql.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2a41e82398520c1cf31313a8003a006e0d176995fa645130dc259030e205708e
description: Enhance data handling, strengthen security, and speed up query responses by using Data 360 SQL. New compact form queries and custom SQL queries now run on Data 360 SQL by default. Existing custom SQL queries continue to use legacy SQL, and you can manually switch them to Data 360 SQL for improved performance.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Speed Up Queries and Improve Data Handling with Data 360 SQL (Beta)

Enhance data handling, strengthen security, and speed up query responses by using Data 360 SQL. New compact form queries and custom SQL queries now run on Data 360 SQL by default. Existing custom SQL queries continue to use legacy SQL, and you can manually switch them to Data 360 SQL for improved performance.

**Where:** This change applies to CRM Analytics in Lightning Experience and Salesforce Classic. CRM Analytics is available in Developer Edition and for an extra cost in Enterprise, Performance, and Unlimited editions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/images/icon_note.png)

Note Improved Data Handling with Data 360 SQL is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer’s sole discretion.

**How:** Select a lens that contains a custom SQL query. In the custom SQL query editor, click the **SQL Version** dropdown and select **Data 360 SQL**.

![Change to Data 360 SQL version](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/analytics/rn_bi_migrate_to_data360_SQL.png)

In the confirmation window, click **Change to Data 360 SQL**, and then click **Update**.

You can't change the SQL version of a query back to Legacy SQL once you have changed it to Data 360 SQL.

#### See Also

- [_Salesforce Help_: Migrate CRM Analytics Queries to Data 360 SQL (Beta)](https://help.salesforce.com/s/articleView?id=analytics.bi_migrate_queries_to_data360_sql.htm&language=en_US)