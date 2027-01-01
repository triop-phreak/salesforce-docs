---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f1ef6deb816a01839b944c17999d4531aa797d28906c09a31fd76347151a8f48
title: "Example: How Codey Outfitters Uses External Change Data Capture"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/external_object_change_tracking_example_intro.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.external_object_change_tracking_example_intro.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f4d36f5ac6b77bc64f4b7567bf69883001bc163688517067508cee09fb17c22d
description: The fictitious company, Codey Outfitters, distributes outdoor equipment from local small businesses to outdoor enthusiasts around the world. The company handles all logistics, such as complying with import laws for each state and country.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Example: How Codey Outfitters Uses External Change Data Capture

The fictitious company, Codey Outfitters, distributes outdoor equipment from local small businesses to outdoor enthusiasts around the world. The company handles all logistics, such as complying with import laws for each state and country.

Over the years, Codey Outfitters has acquired different IT systems to manage orders, shipments, inventory, and billing. It uses Salesforce CRM to manage its customer base and the suppliers whose items it sells. Codey Outfitters wants to provide customers with a one-stop shopping portal where they can see price changes on the gear.

When the inventory is updated, Codey Outfitters wants the change notifications sent to its Salesforce org. Salesforce then performs business logic to determine whether the updates include price changes that are valuable to customers based on their order history. Customers can see or be notified about relevant deals on their Codey Outfitters portal.

Let’s see how Codey Outfitters sets up and uses external change data capture to accomplish these goals.

- **[Set Up the External Data Source and the External Object](https://help.salesforce.com/s/articleView?id=platform.external_object_change_tracking_example_setup.htm&release=264.0.0&type=5)**  
    Codey Outfitters has an OData 4.0 service for its inventory. The company connects its Salesforce org to the inventory by creating an external data source called Gear Inventory and creating an external object called Products.
- **[Monitor External Change Data Capture](https://help.salesforce.com/s/articleView?id=platform.external_object_change_tracking_example_monitor.htm&release=264.0.0&type=5)**  
    With external change data capture enabled, Codey Outfitters’ org polls the external system every 30 minutes. To monitor the tracking status, it queries the BackgroundOperation object. Codey Outfitters prefers to run SOQL queries in the Query Editor of the Developer Console, but you can use your preferred tool.
- **[Subscribe to Changes with Streaming API](https://help.salesforce.com/s/articleView?id=platform.external_object_change_tracking_example_streaming_api.htm&release=264.0.0&type=5)**  
    When Codey Outfitters runs its Bayeux client, the client subscribes to Streaming API on the products publication channel.
- **[React to Changes with Apex Triggers](https://help.salesforce.com/s/articleView?id=platform.external_object_change_tracking_example_create_triggers.htm&release=264.0.0&type=5)**  
    To automate your business with external change events, use Apex triggers.