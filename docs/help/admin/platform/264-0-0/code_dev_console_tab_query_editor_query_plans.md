---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bc8fb7afe5bd1206681fb43ec1b15470b56e691c7fabff9b23cc2b3993278293
title: Retrieve Query Plans
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/code_dev_console_tab_query_editor_query_plans.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.code_dev_console_tab_query_editor_query_plans.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3ca4d29f915b8a218fb201dd00728238e4203b569181245e42862bdbd94fc5e1
description: Use the Query Plan tool to optimize and speed up queries done over large numbers of records. View query plans for SOQL queries, reports, and list views. If custom indexes are available for your organization, use query plans to help you decide when to request a custom index from Salesforce Support.
products:
  - Salesforce Platform
release: "264"
---
# Retrieve Query Plans

Use the Query Plan tool to optimize and speed up queries done over large numbers of records. View query plans for SOQL queries, reports, and list views. If custom indexes are available for your organization, use query plans to help you decide when to request a custom index from Salesforce Support.

To enable the Query Plan button in the Query Editor, click **Help** | **Preferences**, set **Enable Query Plan** to true, and then click **Save**.

To get Query Plans for SOQL queries, enter your query and click the **Query Plan** button in the Query Editor.

The Query Plan window displays all query operations and the cost of each. The Notes pane displays all notes that are available for your highest ranked query plan, which is the query plan that’s currently in use.

To view query plans for reports or list views, complete these steps.

1. Find the ID of your report or list view in its URL.
    
    ![List view IDs follow the "=" in list views' URLs.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_code-264-0-0-production-enus/789bc523-706b-4ae4-8fe9-be6322e38b6b/extend_code/images/code_dev_console_tab_query_editor_query_plan_view_id.png)
2. Enter the report or list view ID in the Query Editor, and then click **Query Plan**.
3. Inspect the query plan for your report or list view.

#### See Also

- [Developer Console Query Editor](https://help.salesforce.com/s/articleView?id=platform.code_dev_console_tab_query_editor.htm&release=264.0.0&type=5 "You can use the Query Editor in the Developer Console to execute a SOQL query or SOSL search on the data in your organization. A SOQL query retrieves data from a single object or multiple related objects in the database. You can execute a SOQL query immediately after data is added to the database. A SOSL query is a free-form text search that retrieves multiple related or unrelated objects and fields. Using SOSL, you can retrieve data for a specific term that exists within a field. And, SOSL can tokenize multiple terms to find relevant records. It can take several minutes for data to be indexed before you can execute a query and get results.")
- [Execute a SOQL Query or SOSL Search](https://help.salesforce.com/s/articleView?id=platform.code_dev_console_tab_query_editor_soql_sosl.htm&release=264.0.0&type=5 "Execute SOQL queries or SOSL searches in the Query Editor panel of the Developer Console.")
- [Query Results Grid](https://help.salesforce.com/s/articleView?id=platform.code_dev_console_tab_query_editor_query_results_grid.htm&release=264.0.0&type=5 "The Query Results grid displays each record as a row. You can create, update, and delete records without leaving the Developer Console. For SOSL search results with multiple objects, each object is displayed on a separate tab.")