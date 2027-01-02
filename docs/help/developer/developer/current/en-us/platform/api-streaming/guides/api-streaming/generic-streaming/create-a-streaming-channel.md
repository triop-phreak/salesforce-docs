---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1f24e93372589c97bfc43838f812fcdc30185cabbb16cdc42e5f72fb44d2f50f
title: Create a Streaming Channel
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-streaming/guides/api-streaming/generic-streaming/create-a-streaming-channel.md
canonical_url: https://developer.salesforce.com/docs/platform/api-streaming/guide/create-a-streaming-channel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cc11f117358ff0224ef594d1df2c507ec641d1c193c152975fb04977e1d9ea77
products:
  - Salesforce Platform
---

# Create a Streaming Channel

Create a new StreamingChannel object by using the Salesforce UI.

You must have the proper Streaming API permissions enabled in your organization.

1.  Log in to your Developer Edition organization.

2.  If you’re using Salesforce Classic, under All Tabs (+), select **Streaming Channels**. If you’re using Lightning Experience, from the App Launcher, select **All Items**, and then click **Streaming Channels**.

3.  On the Streaming Channels page, click **New** to create a streaming channel.

4.  Enter `/u/notifications/ExampleUserChannel` in **Streaming Channel Name**, and an optional description. Your new Streaming Channel page should look something like this:

    ![Screenshot of a new streaming channel](https://developer.salesforce.com/media/api-streaming/new_streaming_channel.png)

5.  Select **Save**. You’ve just created a streaming channel that clients can subscribe to for notifications.

## Result

StreamingChannel is a regular, creatable Salesforce object, so you can also create one programmatically using Apex or any data API like SOAP API or REST API.

Also, if you need to restrict which users can receive or send event notifications, you can use user sharing on the StreamingChannel to control this. Channels shared with public read-only or read-write access send events only to clients subscribed to the channel that also are using a user session associated with the set of shared users or groups. Only users with read-write access to a shared channel can generate events on the channel, or modify the actual StreamingChannel record. To modify user sharing for a StreamingChannel, from Setup, enter `Sharing Settings` in the `Quick Find` box, then select **Sharing Settings** and create or modify a StreamingChannel sharing rule.

Generic streaming also supports dynamic streaming channel creation, which creates a StreamingChannel when a client first subscribes to the channel. To enable dynamic streaming channels in your org, from Setup, enter `User Interface` in the Quick Find box, then select **User Interface**. Enable **Enable Dynamic Streaming Channel Creation**. You can also enable dynamic channel creation in Metadata API using EventSettings.
