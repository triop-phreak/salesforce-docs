---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 857b47e595b93448adbe9a3ffe6dd582875cb1809197122e6ca331a875d896a7
title: Impersonation Requirements
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/server/impers_requ.md
canonical_url: https://help.tableau.com/v0.0/server/en-gb/impers_requ.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1b9d0d77772fcac0a140022402f0259234b0994eedf9e4cdee58ed37a0e013e6
description: Understand the requirements for using SQL Server impersonation in Tableau Server.
---
[Skip to main content](#main-content)

# Impersonation Requirements

Here’s what you need to use feature:

- **Live connections to SQL Server only:** Impersonation can only be used for views that have a live connection to a SQL Server database, version 2005 or newer.
- **I**ndividual database accounts:**** Each person who’ll be accessing the view must have an explicit, individual account in the SQL Server database to which the view connects. Members of an Active Directory (AD) group cannot be impersonated. For example, if Jane Smith is a member of the AD group Sales, and her database administrator adds the Sales AD group to the SQL Server database, Jane cannot be impersonated.
- **Matching credentials and authentication type:** The credentials of each Tableau user's account and their Tableau user authentication type must match their credentials and authentication type in the SQL Server database. For example, if Jane Smith’s Tableau Server user account is `MyCo\jsmith`, the username on the SQL Server database must also be `MyCo\jsmith`. SQL Server must be using Windows Integrated Authentication.
- **SQL Server prerequisites:** In SQL Server you should have a data security table, a view that enforces data security, and you should require that your database users use the view.
- **SQL IMPERSONATE account:** You need a SQL Server database account that has IMPERSONATE permission for the above database users. This is either an account with the sysadmin role or one that has been granted IMPERSONATE permission for each individual user account (see the [MSDN article on EXECUTE AS](http://msdn.microsoft.com/en-gb/library/ms181362.aspx)). The SQL Server account must be one of the following:
    
    - The Tableau Server Run As service account. See [Impersonate with a Run As Service Account](https://help.tableau.com/v0.0/server/en-gb/impers_runas.htm).
    - The workbook publisher's account. See [Impersonate with Embedded SQL Credentials](https://help.tableau.com/v0.0/server/en-gb/impers_SQL.htm).