---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3c77546ed61be82cb73cb9644c4e09ad7f1cdba0fa5a9651e571c31c8bcf1cc0
title: Create Data Streams with DirectConnect
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_streams_direct.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_direct.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d06b341171f9bcd6a091e2d8a6451b787169e43cc8bcb17b3c24a50a82c47d37
description: DirectConnect is a premium feature that allows you to retrieve data directly from an external database, without having to store the data in Marketing Cloud Intelligence’s database. DirectConnect is used in cases where you have data sensitivity issues, or you want to display and interact with your data from an external source instead.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Create Data Streams with DirectConnect

DirectConnect is a premium feature that allows you to retrieve data directly from an external database, without having to store the data in Marketing Cloud Intelligence’s database. DirectConnect is used in cases where you have data sensitivity issues, or you want to display and interact with your data from an external source instead.

Whenever an instance relating to this source is initiated, data in DirectConnect is queried and retrieved live from the external database. For example, when loading a widget that uses at least one DirectConnect dimension or measurement, the data is visible and accessible for the duration of that instance only. Unlike TotalConnect or LiteConnect connections, no data is retrieved with DirectConnect, therefore no rows are added. Although data isn’t stored in Marketing Cloud Intelligence’s database, you can still use data from DirectConnect in calculations and in data classifications. These external databases are supported in DirectConnect:

- PostgreSQL
- Redshift
- Vertica
- Presto
- AWS
- Athena
- MySQL
- SQL
- Server Snowflake

- **[Create a Data Stream with DirectConnect](https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_direct_create.htm&release=264.0.0&type=5)**  
    Use DirectConnect to create a data stream and retrieve data directly from an external database. You can either configure a database, or connect to a database manually with a user and password. After connecting to the database and testing the connection, you can create a query to determine how data from the database is represented in Marketing Cloud Intelligence. Make sure the scope of the query is as close to the consumption requirements as possible for faster processing and performance.
- **[Connection and Performance Optimization in DirectConnect Data Streams](https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_direct_connection.htm&release=264.0.0&type=5)**  
    Setting up a DirectConnect data stream establishes a real-time connection to your database. Each time an entity that uses dimensions or measurements sourced from DirectConnect is loaded, your database is queried in real time. A real-time connection can potentially result in many calls being made to your database concurrently, leading to slower performance and exceeding rate limits.