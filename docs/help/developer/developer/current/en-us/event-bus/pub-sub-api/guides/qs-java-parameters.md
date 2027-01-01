---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 03527351cd05e998c3f99ad2a61968e404dc8f4463c4ddbf70b043a38c50a4ca
title: "Step 3: Configure Client Parameters"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/event-bus/pub-sub-api/guides/qs-java-parameters.md
canonical_url: https://developer.salesforce.com/docs/platform/pub-sub-api/guide/qs-java-parameters.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f511cd2096a60016e5446e08357e7c448540b050f4e982f7aecbfddafd41dd0f
products:
  - Salesforce Platform
---
# Step 3: Configure Client Parameters

The Java client example contains parameters that are passed to the client. Enter values for the required parameters, such as the Pub/Sub API endpoint and your Salesforce login credentials. Optional parameters, such as the event topic, have default values. Provide values only if you want to change the defaults.

1. In your cloned repo, navigate to `src/main/resources` and open the `arguments.yaml` file.
2. Enter the required parameters that are used to establish the streaming connection.

- PUBSUB_HOST: Specify the Pub/Sub API endpoint `api.pubsub.salesforce.com`.
- PUBSUB_PORT: Specify the Pub/Sub API port to be used, `7443` or `443`.
- LOGIN_URL: Specify the login URL of the Salesforce org to use to run the examples, starting with `https://`. For login URL formats, see [My Domain Login and Application URL Formats](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_url_formats.htm&type=5) in Salesforce Help.
- Provide values for either USERNAME and PASSWORD or ACCESS_TOKEN and TENANT_ID.
  - USERNAME and PASSWORD: To authenticate via username and password, specify the Salesforce username and password.
  - ACCESS_TOKEN and TENANT_ID: To authenticate via a session token, specify the sessionToken and tenant ID of the Salesforce org.

**Optional Parameters**

Change the optional parameters if you want to use values other than the defaults. Here’s a description of the optional parameters.

- TOPIC: This parameter is the topic for publishing and subscribing to platform events and for subscribing to change data capture events. The default value is `/event/Order_Event__e`. You can specify the topic of one event or, to subscribe to multiple events, specify the topic of a channel. To learn more about channels, see [Group Platform Events into One Stream with a Custom Channel](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_subscribe_custom_channels.htm) in the _Platform Events Developer Guide_ and [Subscription Channels](https://developer.salesforce.com/docs/atlas.en-us.change_data_capture.meta/change_data_capture/cdc_subscribe_channels.htm) in the _Change Data Capture Developer Guide_.
- NUMBER_OF_EVENTS_TO_PUBLISH: This parameter is the number of events to publish when using the PublishStream RPC. The default value is 5.
- SINGLE_PUBLISH_REQUEST: This parameter indicates whether to add events to a single PublishRequest (true) or in different PublishRequests (false). The default value is false.
- NUMBER_OF_EVENTS_IN_FETCHREQUEST: This parameter is the number of events that the Subscribe RPC requests from the server in each FetchRequest. The default value is 5. The example fetches at most 5 events in each Subscribe request. If you pass in more than 5, it sends multiple Subscribe requests with at most 5 events requested in each FetchRequest. For more information about requesting events, see [Pull Subscription and Flow Control](https://developer.salesforce.com/docs/platform/pub-sub-api/guide/flow-control.html).
- REPLAY_PRESET: This parameter specifies where to start the subscription. To fetch past events that are stored in the event bus, use REPLAY_PRESET with REPLAY_ID. For more information, see the [Readme page](https://github.com/forcedotcom/pub-sub-api/tree/main/java) in the pub-sub-api GitHub repository and [Replaying an Event Stream](https://developer.salesforce.com/docs/platform/pub-sub-api/references/methods/subscribe-rpc.html#replaying-an-event-stream) in the Pub/Sub API documentation.
