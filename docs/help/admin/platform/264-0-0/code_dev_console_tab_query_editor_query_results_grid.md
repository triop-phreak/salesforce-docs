---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c0409096494ffb08d53678cdddfc2eeee5f64209206042407dad4373fee1dfee
title: Query Results Grid
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/code_dev_console_tab_query_editor_query_results_grid.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.code_dev_console_tab_query_editor_query_results_grid.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 552cec795f2b75bcb6d3dd7f255c4b0ffee718cc2cd37a7a62e321096130b08f
description: The Query Results grid displays each record as a row. You can create, update, and delete records without leaving the Developer Console. For SOSL search results with multiple objects, each object is displayed on a separate tab.
products:
  - Salesforce Platform
release: "264"
---
# Query Results Grid

The Query Results grid displays each record as a row. You can create, update, and delete records without leaving the Developer Console. For SOSL search results with multiple objects, each object is displayed on a separate tab.

- To open a record in the results, click the row and click **Open Detail Page**. To edit the record, click **Edit Page** to jump to the record in Salesforce.
- To create a record, click **Insert Row**. Enter the information and click **Save Rows**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_code-264-0-0-production-enus/789bc523-706b-4ae4-8fe9-be6322e38b6b/images/icon_note.png)
    
    Note To insert a row, the query results must contain all the required fields for the object. The required fields must be simple text or number fields. If these conditions aren’t met, a blank row is created but you can’t save it. In this case, click **Create New** to create a record.
- To edit a record within the Query Results grid, double-click the row. Make your changes and click **Save Rows**.
- To delete a record, select the related row and click **Delete Row**.

#### See Also

- [Developer Console Query Editor](https://help.salesforce.com/s/articleView?id=platform.code_dev_console_tab_query_editor.htm&release=264.0.0&type=5 "You can use the Query Editor in the Developer Console to execute a SOQL query or SOSL search on the data in your organization. A SOQL query retrieves data from a single object or multiple related objects in the database. You can execute a SOQL query immediately after data is added to the database. A SOSL query is a free-form text search that retrieves multiple related or unrelated objects and fields. Using SOSL, you can retrieve data for a specific term that exists within a field. And, SOSL can tokenize multiple terms to find relevant records. It can take several minutes for data to be indexed before you can execute a query and get results.")
- [Execute a SOQL Query or SOSL Search](https://help.salesforce.com/s/articleView?id=platform.code_dev_console_tab_query_editor_soql_sosl.htm&release=264.0.0&type=5 "Execute SOQL queries or SOSL searches in the Query Editor panel of the Developer Console.")
- [Retrieve Query Plans](https://help.salesforce.com/s/articleView?id=platform.code_dev_console_tab_query_editor_query_plans.htm&release=264.0.0&type=5 "Use the Query Plan tool to optimize and speed up queries done over large numbers of records. View query plans for SOQL queries, reports, and list views. If custom indexes are available for your organization, use query plans to help you decide when to request a custom index from Salesforce Support.")