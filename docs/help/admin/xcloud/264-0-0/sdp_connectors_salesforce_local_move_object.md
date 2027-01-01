---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b356953e48cf3b5a911855658a9abab63703cbba8f007aebd1d501627cfc612b
title: Move Salesforce Objects Between Local Connections
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sdp_connectors_salesforce_local_move_object.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sdp_connectors_salesforce_local_move_object.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a80140e0a138be194ed48f6353217a4ca4d87e72d02a1d3f30d2afb5916fb63e
description: You can reassign objects from one local connection to another local connection.
products:
  - Cross Cloud
release: "264"
---
# Move Salesforce Objects Between Local Connections

You can reassign objects from one local connection to another local connection.

1. From the Data Manager's Connections tab, select the connection associated with the object. Use the search bar to find the connection and object if you have many connections. The connection's associated objects are listed.
2. Click the menu ![Actions button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/actions_button.png)to the right of the object you want to remove.
3. Click **Switch Connection**. This option is available after you’ve created another local connection.
4. Click the connection to associate this object with and click **Switch Connection**.
    
    An object that is moved to another connection runs data sync when next used by a dataflow.