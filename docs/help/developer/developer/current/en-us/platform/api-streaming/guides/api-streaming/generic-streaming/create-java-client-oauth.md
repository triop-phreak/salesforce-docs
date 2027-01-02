---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f683c98c44dcfee5af1556ad80c79f995172e840fff15813fa46ea12075c0e4f
title: Run a Java Client with OAuth Bearer Token Login
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-streaming/guides/api-streaming/generic-streaming/create-java-client-oauth.md
canonical_url: https://developer.salesforce.com/docs/platform/api-streaming/guide/create-java-client-oauth.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 019b40020a08c7ab2aefa9ee197bc166416aceb05184927fa1f3b777fdb9205e
products:
  - Salesforce Platform
---

# Run a Java Client with OAuth Bearer Token Login

Run a Java client that uses EMP Connector to subscribe to the channel with OAuth authentication.

Obtain an OAuth bearer access token for your Salesforce user. You supply this access token in the connector example.

See [Set Up Authorization with OAuth 2.0](https://developer.salesforce.com/docs/platform/api-streaming/code-examples/code-sample-auth-oauth.md). Also see [Authorize Apps with OAuth](https://help.salesforce.com/articleView?id=remoteaccess_authenticate.htm).

Let’s run an example that uses OAuth bearer token login.

1.  Get the EMP Connector project from GitHub. See [Step 3: Download and Build the Project](https://developer.salesforce.com/docs/platform/api-streaming/code-examples/code-sample-java-download-jars.md).

2.  In the /src/main/java/com/salesforce/emp/connector/example folder, open the [BearerTokenExample.java](https://github.com/forcedotcom/EMP-Connector/blob/master/src/main/java/com/salesforce/emp/connector/example/BearerTokenExample.java) Java source file.

3.  Run the `BearerTokenExample` class, and provide the following argument values.

    | Argument | Value                                          |
    | -------- | ---------------------------------------------- |
    | username | Username of the logged-in user.                |
    | password | Password for the username (or logged-in user). |
    | channel  | `/u/notifications/ExampleUserChannel`          |

    Optionally, to receive different events, you can include a replay ID as the last argument. Valid values are:

    - –1 — Get all new events sent after subscription. This option is the default.
    - –2 — Get all new events sent after subscription and all past events within the retention window. Use -2 sparingly. If a large volume of event messages is stored, retrieving all event messages can slow performance.
    - Specific number — Get all events that occurred after the event with the specified replay ID.

4.  When you run this client app and generate notifications using the REST resource, the output will look something like:

    ```nolang
    Subscribed: Subscription [/u/notifications/ExampleUserChannel:-1]
    Received:
    {payload=Broadcast message to all subscribers, event={createdDate=2016-12-13T00:57:36.020Z, replayId=1}}
    Received:
    {payload=Another message, event={createdDate=2016-12-13T00:58:16.591Z, replayId=2}}
    ```

In the next step, you learn how to generate notifications using REST.
