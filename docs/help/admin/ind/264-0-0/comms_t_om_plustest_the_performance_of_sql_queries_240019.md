---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a65f926b7a543ab3264be1dca727d6e1d48c20224c121ee6cb60ce8cb263231c
title: "OM Plus: Test the Performance of SQL Queries"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_om_plustest_the_performance_of_sql_queries_240019.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_om_plustest_the_performance_of_sql_queries_240019.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3fbbc3666209e23dce7d1265b12a689d0f2258d8c1b4d87291daf9e57770034a
description: Test your SQL queries in Order Management Plus databases to see if they are working or need further optimization.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# OM Plus: Test the Performance of SQL Queries

Test your SQL queries in Order Management Plus databases to see if they are working or need further optimization.

The Database SQL Query Runner provides information that indicates whether a query is running efficiently or is out of normal boundaries.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)

Note

To be able to test SQL queries, ensure that the OM Plus user profile (not the Salesforce user profile) has the **Database SQL Query Executor** profile assigned to it. See [OM Plus:­ Assign a User Profile to a User](https://help.salesforce.com/s/articleView?id=ind.comms_t_om_plusassign_a_user_profile_to_a_user_242570.htm&release=264.0.0&type=5 "User profiles help you manage user access to Order Management Plus. For example, a user profile can control read or write access or permission to particular functionality such as the Database SQL Query Runner.").

To test the performance of SQL queries in OM Plus databases, follow these steps:

1. In Lightning Experience, click the App Launcher: ![Lightning App Launcher icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/iom-app_launcher_icn.png)
2. Begin to type XOM Administration until **Vlocity XOM Administration** appears in the list.
3. Click **Vlocity XOM Administration**. The Vlocity XOM Administration page opens.
4. In the Vlocity XOM Administration page, in the OM Plus DB Query Runner section, click **Open**.
    
    In the **OM Plus DB Query Runner** page, the database tables that you can query are shown in the **Limitations** section to the right:
    
    ![The Limitations section with a highlight around the list of tables available for querying.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/permitted_table_queries.png)
    
    For more information about the OM Plus database structure and tables, view or download the following document: [OM Plus Database Design](https://volt.my.salesforce.com/sfc/p/o0000000ikm8/a/3m000000nytl/vf9mjlb2lmhiykqhyh7_cew3gmoc4kjumiab2_cq8zo)
5. In the **Please enter your SQL query** section, enter your SQL query. For example, select \* from vloc\_objects where id > 1000 limit 10
    
    The maximum limit of the number of results is 500.
6. Click one of the buttons to run your query:
    
    - **Explain:** Returns the query plan.
    - **Explain Analyze:** Returns the query plan, row count, and run time (planning time and execution time).
    - **Execute:** Returns the database rows.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)
    
    Note
    
    You can run a maximum of six queries per minute. If you enter an invalid query, an error message is shown underneath the buttons:

The query results are shown in a section underneath the buttons:

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)

Note

If an authorization error appears, you may need to clear the security cache for the user. To see how to clear the security cache, follow the steps in [OM Plus:­ Assign a User Profile to a User](https://help.salesforce.com/s/articleView?id=ind.comms_t_om_plusassign_a_user_profile_to_a_user_242570.htm&release=264.0.0&type=5 "User profiles help you manage user access to Order Management Plus. For example, a user profile can control read or write access or permission to particular functionality such as the Database SQL Query Runner.").