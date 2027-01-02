---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 91e486892782d7dcd247066f3709bbc5960d9f5d71cc356854e5a5bf52b9e79d
title: Run a Java Client with Username and Password Login
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-streaming/guides/api-streaming/generic-streaming/create-java-client.md
canonical_url: https://developer.salesforce.com/docs/platform/api-streaming/guide/create-java-client.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3552be7749251fdd6f3a3c197bb5ac64ba971f365e120d8daa9b4cbab33e8ae7
products:
  - Salesforce Platform
---

# Run a Java Client with Username and Password Login

Run a Java client that uses EMP Connector to subscribe to the channel with username and password authentication.

1.  Get the EMP Connector project from GitHub. See [Step 3: Download and Build the Project](https://developer.salesforce.com/docs/platform/api-streaming/code-examples/code-sample-java-download-jars.md).

2.  In the /src/main/java/com/salesforce/emp/connector/example folder, open the [LoginExample.java](https://github.com/forcedotcom/EMP-Connector/blob/master/src/main/java/com/salesforce/emp/connector/example/LoginExample.java) source file.

3.  Run the `LoginExample` class and provide arguments.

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

Generally, don’t handle usernames and passwords of others when running code in production. In a production environment, delegate the login to OAuth. The next step connects to Streaming API with OAuth.
