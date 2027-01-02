---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ee7e1d42c6fce852e2d8b32ebdcdfb24662c4740acf99f790dd77f44784b6176
title: Get Custom Channels and Channel Members
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/platform-events-filter-list-channels.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-filter-list-channels.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6b02154274982bfa8c4cb40f0822ddb279dbb5ef215a50f6fae963d97a310550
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

**Id:** 0YLRM000000004X4AQ

**DeveloperName:** MyChannel

**ChannelType:** event

**MasterLabel:** Custom Channel for Platform Events

And this query returns all the channel members.

```nolang
SELECT Id, DeveloperName,EventChannel,FilterExpression, SelectedEntity FROM PlatformEventChannelMember
```

If you're using Postman, expand **Event Platform** | **Custom Channels**, and then click **List channel members**.

Sample result (the `SelectedEntity` field references the ID of the custom platform event):

**Id:** 0v8RM0000000MnNYAU

**DeveloperName:** MyChannel_chn_Order_Event_e

**EventChannel:** 0YLRM000000004X4AQ

**FilterExpression**

```nolang
(City__c LIKE 'S%' OR City__c='New York') AND Amount__c>10.50
```

**SelectedEntity:** 01IRM0000006mrs2AA

