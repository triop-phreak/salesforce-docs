---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2f24385f7513d8dce9d7a15406d8e7b84bb05b122ad1d6f9ae31fb46ea6be71f
title: Get Custom Channels and Channel Members
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/change-data-capture/guides/change-data-capture/cdc-filter-list-channels.md
canonical_url: https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-filter-list-channels.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 57a77fcbc7dae41278e155ef42b3f6e8a707259f814723f29eb09b4af6ce0c69
products:
  - Salesforce Platform
---

# Get Custom Channels and Channel Members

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

This query returns all the custom channels.

```nolang
SELECT Id, DeveloperName, ChannelType, MasterLabel FROM PlatformEventChannel
```

If you're using Postman, expand **Event Platform** | **Custom Channels**, and then click **List event channels**.

Sample result:

**Id:** 0YLRM000000004m4AA

**DeveloperName:** FilteredChannel

**ChannelType:** data

**MasterLabel:** My Custom Filtered Channel

And this query returns all the channel members.

```nolang
SELECT Id, DeveloperName,EventChannel,FilterExpression, SelectedEntity FROM PlatformEventChannelMember
```

If you're using Postman, expand **Event Platform** | **Custom Channels**, and then click **List channel members**.

Sample result (the `SelectedEntity` field references the ID of the custom platform event):

**Id:** 0v8RM0000004VAKYA2

**DeveloperName:** FilteredChannel_chn_AccountChangeEvent

**EventChannel:** 0YLRM000000004m4AA

**FilterExpression**

```nolang
Industry='Agriculture' AND NumberOfEmployees>1000
```

**SelectedEntity:** AccountChangeEvent

