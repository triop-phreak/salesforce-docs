---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: be229e24a291e32dabc592e681203b9a7833f655bd1f2de63655989f77a01496
title: Use Query Editor in a Data Cloud One Companion Org
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_query_editor_data_cloud_one.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_query_editor_data_cloud_one.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cbf07ff9df7f8c1acfe589b8bb959b9c02fcc7a7a2cb7b9e208c6e5c6e18ef48
description: Query Editor has the same features in the Data Cloud One app as it does in Data 360. However, its settings and data access capabilities vary depending on the companion org.
products:
  - Data 360
release: "264"
---
# Use Query Editor in a Data Cloud One Companion Org

Query Editor has the same features in the Data Cloud One app as it does in Data 360. However, its settings and data access capabilities vary depending on the companion org.

- Within a companion org, Query Editor can only access Data 360 data in data spaces shared with that companion org. This limitation maintains data isolation and security protocols between organizations.
- Query workspaces aren't synchronized with companion organizations. Create query workspaces specific to the org you use.
- You can only create new query workspaces in data spaces that are synchronized with that companion org. You can't create a workspace in a data space that hasn't been shared.