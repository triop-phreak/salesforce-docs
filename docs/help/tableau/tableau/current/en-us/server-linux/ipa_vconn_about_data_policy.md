---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 592cd37f58261636b771d69de7b892b50d1c56688d2c37a6d6f3f33bb5063a63
title: About Data Policies
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/ipa_vconn_about_data_policy.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/ipa_vconn_about_data_policy.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 18aab3517f4be6492409f728d794d1be811f3ebe502f979991d8d57f62274ce4
description: Quick help on data policies that apply row-level security in a virtual connection.
products:
  - Tableau Data Management
---
[Skip to main content](#main-content)

# About Data Policies

Use a data policy when you want to apply row-level security to one or more tables in the connection. Data policies apply to both live and extract connections.

A data policy has three main components:

![An example of the three components of a data policy](/tableau/current/en-us/server-linux/en-us/Img/ipa_vconns_policy_components.png)

1. The tables it applies to, called policy tables. These are the tables that are filtered.
2. The mapped columns that define the relationships between tables (for example, between entitlement and fact tables) and between table columns and policy columns. A policy column is the column used to filter data.
3. The policy condition, which is an expression that is evaluated for every row at query time. When TRUE, the row is shown in the query.

To get started, click ![Create New Policy button](/tableau/current/en-us/server-linux/en-us/Img/ipa_Create_New_Policy_btn.png).

[Read full topic](https://help.tableau.com/current/server-linux/en-us/dm_vconn_create_rlspolicy.htm)

## Related tasks

[About the Virtual Connection Editor](https://help.tableau.com/current/server-linux/en-us/ipa_vconn_about_editor.htm)

[Add Tables to the Connection](https://help.tableau.com/current/server-linux/en-us/ipa_vconn_add_tables.htm)

[Create and Test Data Policies](https://help.tableau.com/current/server-linux/en-us/ipa_vconn_create_data_policy.htm)

Not finding what you need?

Go online to see [all Tableau help](https://www.tableau.com/support/help)