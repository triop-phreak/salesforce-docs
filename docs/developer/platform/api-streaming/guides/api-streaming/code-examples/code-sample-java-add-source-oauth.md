---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: af98a3886cb69dc0a53083d8b5589ee1328202d8421fefd2a1054b2ad3418172
title: "(Optional) Step 5: Use the Connector with OAuth Bearer Token Login"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-streaming/guides/api-streaming/code-examples/code-sample-java-add-source-oauth.md
canonical_url: https://developer.salesforce.com/docs/platform/api-streaming/guide/code-sample-java-add-source-oauth.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 793c357bf5acfcc4711c68ee19bd8c00ca1e24c4382b2eeb705943c07c9f2760
products:
  - Salesforce Platform
---

# (Optional) Step 5: Use the Connector with OAuth Bearer Token Login

You can use the connector with OAuth authentication as an alternative to username and password authentication. This step is optional and requires an OAuth token.

Obtain an OAuth bearer access token for your Salesforce user. You supply this access token in the connector example.

See [Set Up Authorization with OAuth 2.0](https://developer.salesforce.com/docs/platform/api-streaming/guide/code-sample-auth-oauth.md). Also see [Authorize Apps with OAuth](https://help.salesforce.com/articleView?id=remoteaccess_authenticate.htm).

Let’s run an example that uses OAuth bearer token login.

1.  In the /src/main/java/com/salesforce/emp/connector/example folder, open the [BearerTokenExample.java](https://github.com/forcedotcom/EMP-Connector/blob/master/src/main/java/com/salesforce/emp/connector/example/BearerTokenExample.java) Java source file.

2.  Run the `BearerTokenExample` class, and provide the following argument values.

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
          url
        </td>
        <td>
          URL of the Salesforce instance of the logged-in user
        </td>
      </tr>
      <tr>
        <td>
          token
        </td>
        <td>
          The access token returned by the OAuth authentication flow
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

    If you’re listening to another event type, the output would look a bit different. Some events require that you publish the notification instead of Salesforce, such as with platform events.
