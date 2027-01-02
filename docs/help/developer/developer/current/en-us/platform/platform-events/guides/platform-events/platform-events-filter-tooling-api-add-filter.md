---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d0818b98f1b22c90bc816898c75253a3b648f0490f6d4a308fd495ac4a3f88dc
title: Add a Filter with Tooling API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/platform-events-filter-tooling-api-add-filter.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-filter-tooling-api-add-filter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 27d48556ccd620f4d9dcecfc55fa57a961beaa87e76ea97faa5cdc76a3964db1
products:
  - Salesforce Platform
---

# Add a Filter with Tooling API

Before you can add a filter, create a channel. Use PlatformEventChannel in Tooling API, and specify API version 56.0 or later.

## Before You Begin

|User Permissions Needed| |
|-----------------------|--|
|To create or update PlatformEventChannel and PlatformEventChannelMember objects:|Customize Application|
|To use REST API:|API Enabled|

You can use your preferred REST API tool to perform these steps. We recommend using Postman with the Salesforce Platform APIs collection, which contains handy templates for Salesforce API calls. To set up Postman, see [Quick Start: Connect Postman to Salesforce](https://trailhead.salesforce.com/content/learn/projects/quick-start-connect-postman-to-salesforce) in Trailhead.

1.  To create a channel, send a POST request to this URI.

    ```nolang
    /services/data/v68.0/tooling/sobjects/PlatformEventChannel
    ```

    If you're using Postman, expand **Event Platform** | **Custom Channels** | **Platform Event**, and click **Create channel**.

2.  Use this example request body. To have this channel accept platform events, `event` is specified for `channelType`.

    ```nolang
    {
      "FullName": "MyChannel__chn",
      "Metadata": {
        "channelType": "event",
        "label": "Custom Channel for Platform Events"
      }
    }
    ```

    You receive a response similar to this example response.

    ```nolang
    {
      "id" : "0YLRM000000004X4AQ",
      "success" : true,
      "errors" : [ ],
      "warnings" : [ ],
      "infos" : [ ]
    }
    ```

3.  Add a channel member that specifies the custom platform event and filter expression. This example references the custom platform event, Order_Event__e. Send a POST request to this URI.

    ```nolang
    /services/data/v68.0/tooling/sobjects/PlatformEventChannelMember
    ```

    If you're using Postman, expand **Event Platform** | **Custom Channels** | **Platform Event**, and click **Create channel member**.

4.  Use this example request body.

    ```nolang
    {
     "FullName": "MyChannel_chn_Order_Event_e",
     "Metadata": {
      "eventChannel": "MyChannel__chn",
      "filterExpression": "(City__c LIKE 'S%' OR City__c='New York') AND Amount__c>10.50",
      "selectedEntity": "Order_Event__e"
     }
    }
    
    ```

    You receive a response similar to this example response.

    ```nolang
    {
      "id" : "0v8RM0000000MnNYAU",
      "success" : true,
      "errors" : [ ],
      "warnings" : [ ],
      "infos" : [ ]
    }
    ```


## Next Steps

To update a filter expression, perform a PATCH request to `/services/data/v68.0/tooling/sobjects/PlatformEventChannelMember/<ChannelMemberID>`, and pass in the entire request body with the new filter expression. You can update only the `filterExpression` field of a channel member. All other fields aren’t updateable.

If your Salesforce org has a namespace, prepend the namespace prefix to each field used in `filterExpression` and the `selectedEntity` value in the PlatformEventChannelMember request body. For example, if the namespace is `ns`, the request body in this example becomes:

```nolang
{
  "FullName": "MyChannel_chn_Order_Event_e",
  "Metadata": {
    "eventChannel": "MyChannel__chn",
    "filterExpression": "(ns__City__c LIKE 'S%' OR ns__City__c='New York') AND ns__Amount__c>10.50",
    "selectedEntity": "ns__Order_Event__e"
  }
}

```

**See Also**  


-   [*Tooling API Developer Guide*: PlatformEventChannel](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/tooling_api_objects_platformeventchannel.htm)
-   [*Tooling API Developer Guide*: PlatformEventChannelMember](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/tooling_api_objects_platformeventchannelmember.htm)

