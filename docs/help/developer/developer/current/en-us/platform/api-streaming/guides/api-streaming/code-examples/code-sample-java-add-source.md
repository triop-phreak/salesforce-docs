---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e5141c0425a40b50fe739ca56c9e48d1c5d0db70a2d1d60061ba0237164cae91
title: "Step 4: Use the Connector with Username and Password Login"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-streaming/guides/api-streaming/code-examples/code-sample-java-add-source.md
canonical_url: https://developer.salesforce.com/docs/platform/api-streaming/guide/code-sample-java-add-source.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6f774efaedbcc53c6cb1bfa1a539a4a84ec5c47bc39d239bf50ef18b7f650503
products:
  - Salesforce Platform
---

# Step 4: Use the Connector with Username and Password Login

Now that you’ve downloaded and built EMP Connector, use it to connect to CometD and subscribe to the PushTopic.

Let’s run an example that uses username and password login.

1.  In the /src/main/java/com/salesforce/emp/connector/example folder, open the [LoginExample.java](https://github.com/forcedotcom/EMP-Connector/blob/master/src/main/java/com/salesforce/emp/connector/example/LoginExample.java) source file.

2.  Run the `LoginExample` class and provide arguments.
    1.  In Package Explorer, navigate to the LoginExample.java file. Right-click the file, and select **Run As** | **Run Configurations**.

    2.  On the Arguments tab, add values for the following arguments, separated by a space.

        <sfdocstbl><table>
        <col>
        </col>
        <col>
        </col>
        <thead>
          <tr>
            <th>
              Argument
            </th>
            <th>
              Value
            </th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              username
            </td>
            <td>
              Username of the logged-in user
            </td>
          </tr>
          <tr>
            <td>
              password
            </td>
            <td>
              Password for the username (or logged-in user)
            </td>
          </tr>
          <tr>
            <td>
              channel
            </td>
            <td>
              The channel name for the PushTopic:
              <code>/topic/InvoiceStatementUpdates</code>
              <p>
                This quick start is based on a PushTopic event. Alternatively, you can use EMP Connector to listen to any event type. The following lists channel name formats for a sample of streaming events available in the Lightning Platform.
              </p>
              <p>
                <strong>Platform event</strong>
              </p>
              <p>
                For a custom platform event—
                <code>/event/EventName__e</code>
              </p>
              <p>
                For a standard platform event—
                <code>/event/EventName</code>
              </p>
              <p>
                For a custom channel—
                <code>/event/ChannelName__chn</code>
              </p>
              <p>
                <strong>Change Data Capture event</strong>
              </p>
              <p>
                For all change events—
                <code>/data/ChangeEvents</code>
              </p>
              <p>
                For a specific standard object—
                <code>/data/ObjectNameChangeEvent</code>
              </p>
              <p>
                For a specific custom object—
                <code>/data/CustomObjectName__ChangeEvent</code>
              </p>
              <p>
                For a custom channel—
                <code>/data/ChannelName__chn</code>
              </p>
              <p>
                <strong>PushTopic event</strong>
              </p>
              <p>
                <code>/topic/PushTopicName</code>
              </p>
              <p>
                <strong>Generic event</strong>
              </p>
              <p>
                <code>/u/notifications/GenericStreamingChannel</code>
              </p>
            </td>
          </tr>
        </tbody>
        </table></sfdocstbl>

    3.  Click **Run**.

        The sample is now subscribed to the event channel and is listening to event notifications. As soon as an event notification is published and received, the tool prints it to the console.

        Optionally, to receive different events, you can include a replay ID as the last argument. Valid values are:

        - –1 — Get all new events sent after subscription. This option is the default.
        - –2 — Get all new events sent after subscription and all past events within the retention window. Use -2 sparingly. If a large volume of event messages is stored, retrieving all event messages can slow performance.
        - Specific number — Get all events that occurred after the event with the specified replay ID.

3.  In a browser window, create or modify an invoice statement. After you create or change data that corresponds to the query in your PushTopic, the output looks similar to the following.

    ```nolang
    Subscribed: Subscription [/topic/InvoiceStatementUpdates:-1]
    Received:
    {event={createdDate=2016-12-12T22:31:48.035Z, replayId=1, type=created}, sobject={Status__c=Open, Id=a070P00000pn0hyQAA, Name=INV-0001, Description__c=blah}}
    Received:
    {event={createdDate=2016-12-12T22:32:06.440Z, replayId=2, type=updated}, sobject={Status__c=Negotiating, Id=a070P00000pn0hyQAA, Name=INV-0001, Description__c=blah}}
    Received:
    {event={createdDate=2016-12-12T22:32:57.404Z, replayId=3, type=created}, sobject={Status__c=Open, Id=a070P00000pn0lfQAA, Name=INV-0002, Description__c=Laptops and accessories.}}

    ```

    **note:** If you’re listening to another event type, the output would look a bit different. Some events require that you publish the notification instead of Salesforce, such as with platform events.

Generally, don’t handle usernames and passwords of others when running code in production. In a production environment, delegate the login to OAuth. The next step connects to Streaming API with OAuth.
