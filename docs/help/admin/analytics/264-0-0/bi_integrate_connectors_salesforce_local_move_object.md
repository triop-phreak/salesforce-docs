---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a84bda612547d0dca9593d223759f4cb474ed6295111ba0c3f86d3837fbddac7
title: Move Salesforce Objects Between Local Connections
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_connectors_salesforce_local_move_object.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_connectors_salesforce_local_move_object.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 171a1af25362071fba33c7c5dbb53d4eb6f1d01a59cb205b70b323fa44a72fd5
description: You can reassign objects from one local connection to another local connection.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Move Salesforce Objects Between Local Connections

You can reassign objects from one local connection to another local connection.

1. From the Data Manager's Connections tab, select the connection associated with the object. Use the search bar to find the connection and object if you have many connections. The connection's associated objects are listed.
2. Click the menu ![Actions button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/analytics/images/actions_button.png) to the right of the object you want to remove.
3. Click **Switch Connection**. This option is available after you’ve created another local connection.
4. Click the connection to associate this object with and click **Switch Connection**.

An object that is moved to another connection runs data sync when next used by a dataflow.