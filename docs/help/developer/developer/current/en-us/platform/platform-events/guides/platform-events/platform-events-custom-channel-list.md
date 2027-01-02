---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bd048de40d9b0a9817e61d8e0f99c581ec90cab6b12e63d73936394268bdb254
title: List Custom Channels and Channel Members
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/platform-events-custom-channel-list.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-custom-channel-list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e2be7cb2dba6062cbe47e2e2b0cedcb0173ce087bd83cade25ea4050e9e5b0eb
products:
  - Salesforce Platform
---

# List Custom Channels and Channel Members

You can find which channels and channel members are set up in your Salesforce org by performing SOQL queries through Tooling API.

|User Permissions Needed| |
|-----------------------|--|
|To query PlatformEventChannel and PlatformEventChannelMember Tooling objects:|View Setup and Configuration|
|To use REST with Tooling API:|API Enabled|

To perform SOQL queries, make a REST `query` call or use the Query Editor in the Developer Console with the **Tooling API** option selected. To make REST calls using Postman, set up Postman with the Salesforce Platform APIs collection. See [Quick Start: Connect Postman to Salesforce](https://trailhead.salesforce.com/content/learn/projects/quick-start-connect-postman-to-salesforce) in Trailhead.

Perform a GET request to this endpoint with the SOQL query appended.

```nolang
/services/data/v68.0/tooling/query?q=<query>

```

This query returns all the custom channels. The query results in this page are based on the `Order_Channel__chn` channel.

```nolang
SELECT Id, DeveloperName, ChannelType, MasterLabel FROM PlatformEventChannel
```

If you're using Postman, expand **Event Platform** | **Custom Channels**, and then click **List event channels**.

Sample result:

**Id:** 0YLRM0000004CEI4A2

**DeveloperName:** Order_Channel

**ChannelType:** event

**MasterLabel:** Custom Channel for Orders

And this query returns all the channel members.

```nolang
SELECT Id, DeveloperName,EventChannel, SelectedEntity FROM PlatformEventChannelMember
```

If you're using Postman, expand **Event Platform** | **Custom Channels**, and then click **List channel members**.

For example, the query returns the two channel members created earlier. The `SelectedEntity` field references the ID of the custom platform event.

First channel member:

**Id:** 0v8RM0000000N6uYAE

**DeveloperName:** Order_Channel_chn_Order_NorthAmer_e

**EventChannel:** 0YLRM0000004CEI4A2

**SelectedEntity:** 01IRM0000006w522AA

Second channel member:

**Id:** 0v8RM0000004VPJYA2

**DeveloperName:** Order_Channel_chn_Order_EMEA_e

**EventChannel:** 0YLRM0000004CEI4A2

**SelectedEntity:** 01IRM0000006w572AA

