---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 888ee8370e79a746eb31992746b040ea88c63512f554c904d514f60b59ddf6cb
title: Recommended Actions Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/action_launcher_recommended_actions_configuration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.action_launcher_recommended_actions_configuration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b12ae87fa10e26b0ad970e9f880b801f6e3e2275870764e1097b99c13b3c4339
description: Action Launcher shows recommended actions based on semantic search or the meaning of search keywords. Recommended actions can also be based on context, deriving the appropriate purpose from record data, such as Case Subject and Description, or from customer conversation transcripts. To configure recommended actions, first set up the recommended actions admin settings. Next, you must create data streams to get actions and service processes from Salesforce objects, map these data streams to Data Model Objects (DMOs), and create search indexes for the DMOs.
products:
  - Manufacturing
release: "264"
---
# Recommended Actions Configuration

Action Launcher shows recommended actions based on semantic search or the meaning of search keywords. Recommended actions can also be based on context, deriving the appropriate purpose from record data, such as Case Subject and Description, or from customer conversation transcripts. To configure recommended actions, first set up the recommended actions admin settings. Next, you must create data streams to get actions and service processes from Salesforce objects, map these data streams to Data Model Objects (DMOs), and create search indexes for the DMOs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Starter</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with the <a href="https://help.salesforce.com/s/articleView?id=ind.action_launcher_permissions.htm&amp;release=264.0.0&amp;type=5" title="Users access Action Launcher in their Salesforce org through supported editions, add-ons, and permissions.">required add-ons</a></td></tr></tbody></table>

- **[Enable Recommended Actions](https://help.salesforce.com/s/articleView?id=ind.action_launcher_enable_recommended_actions.htm&release=264.0.0&type=5)**  
    To show recommended actions in Action Launcher, enable the actions for the deployment or the service catalog Action Launcher configuration.
- **[Data Streams Configuration](https://help.salesforce.com/s/articleView?id=ind.action_launcher_data_streams_configuration.htm&release=264.0.0&type=5)**  
    Install Recommended Record Selectable Actions and Recommended Service Processes data kits to configure data streams. Think of these kits as pre-built recipes for moving data. The data streams take information about available actions and service processes from your existing Salesforce records. They then automatically map this information into a standardized, organized format, making it ready for use.
- **[Search Index for Action Launcher Recommended Actions](https://help.salesforce.com/s/articleView?id=ind.action_launcher_search_index_creation.htm&release=264.0.0&type=5)**  
    Action Launcher uses a search index to efficiently retrieve recommended actions for a user's query. To retrieve recommended actions, you must create two search indexes, one for deployment Action Launcher configuration and one for service catalog Action Launcher configuration.