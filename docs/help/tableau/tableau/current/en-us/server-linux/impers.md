---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5d4f21b8014799a1af2fc4ca149a5ff9ac77003873ab4f07f5da7b99505f7b6e
title: SQL Server Impersonation
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/impers.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/impers.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 455bbf8946986a41d0a2b07900473f5c7d03fd9b96b7e92392ac2834ead219ab
description: Understand SQL Server impersonation, letting Tableau query on behalf of database users.
---
[Skip to main content](#main-content)

# SQL Server Impersonation

Impersonation in the context of Tableau Server means allowing one user account to act on behalf of another user account. You can configure Tableau and Microsoft SQL Server to perform database user impersonation, so that the SQL Server database account used by Tableau Server queries on behalf of SQL Server database users, who are also Tableau users.

The main benefit of this feature is it allows administrators to implement and control their data security policy in one place: their databases. When Tableau users access a view with a live connection to a SQL Server database, the view only displays what the users' database permissions authorize them to see. An additional benefit is that the users don't have to respond to a database sign-in prompt when they open the view. Also, workbook publishers don't have to rely on user-specific filters to restrict what's seen in views.

## Other articles in this section