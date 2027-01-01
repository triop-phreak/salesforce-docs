---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cd80f7b82969bb842f4985670265973184e3c5f3a1555ecfd0563d3a0a43b009
title: Sharing Granular Data Centers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_lakes_sharing.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_lakes_sharing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1806df19a017884113490c9608d40ea297c4ea986c53c15924db5b360a2a8a22
description: You can share a Granular Data Center if it contains data that is relevant to other workspaces in the same account.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Sharing Granular Data Centers

You can share a Granular Data Center if it contains data that is relevant to other workspaces in the same account.

For example, an agency pulls event-level data from a source that contains all the agency’s activities for all its clients. In this case, the agency wants to share that data with the other workspaces.

A workspace can share its own native Granular Data Centers with other workspaces in the same account, and the other workspaces can query the data within their own workspace. You can share an entire Granular Data Center or parts of it (tables or views).

When a Granular Data Center is shared, the workspace can query the Granular Data Center and use the results to export reports. You can also create TotalConnect or LiteConnect data streams based on the local querying of the source Granular Data Center.

- **[Share a Granular Data Center with Other Workspaces](https://help.salesforce.com/s/articleView?id=mktg.dato_data_lakes_sharing_workspace.htm&release=264.0.0&type=5)**  
    Share a Granular Data Center with other workspaces to share tables and views with other users.
- **[Query Shared Granular Data Centers](https://help.salesforce.com/s/articleView?id=mktg.dato_data_lakes_share_query.htm&release=264.0.0&type=5)**  
    You can query a shared Granular Data Center and pull views and tables from other Granular Data Centers.
- **[Managing Shared Granular Data Centers](https://help.salesforce.com/s/articleView?id=mktg.dato_data_lakes_share_manage.htm&release=264.0.0&type=5)**  
    You can view and manage shared Granular Data Centers and workspaces that have access to the Granular Data Centers.