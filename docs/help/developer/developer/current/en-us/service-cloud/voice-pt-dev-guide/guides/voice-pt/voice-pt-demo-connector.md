---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f8e656b85e247fcc66303e7e7851c54f25b8493a758d71d79a545b1b1734f3bd
title: Use the Demo Connector
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-pt-dev-guide/guides/voice-pt/voice-pt-demo-connector.md
canonical_url: https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-demo-connector.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c21d6994f0d9b6ee46ef25e26dc384a44e5166e4cdbc1135424933b5977c26ba
products:
  - Service Cloud Voice
---

# Use the Demo Connector

The demo connector is a sample application for partner telephony systems that integrate with Salesforce Voice. It demonstrates an optimal Voice implementation based on a group of telephony API mocks. It also includes a voice call simulation tool to test call actions such as making and answering calls and using phone controls.

**important:** Use the demo connector as a reference when developing your custom integration code. Salesforce provides support for features in the demo connector, but we can’t debug or troubleshoot custom connector code.

## Start the Demo Connector

The `byo-demo-connector` is provided as part of the [Demo Connector](https://github.com/salesforce-misc/byo-demo-connector) in GitHub.

1.  Clone the git repo, and install the NPM dependencies.

    ```nolang
    $ git clone git@github.com:salesforce-misc/byo-demo-connector.git
    $ cd byo-demo-connector
    $ npm install
    ```

2.  Add a private key generated from [Generate a Self-Signed Certificate with OpenSSL](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-generate-certificate.md).

    ```nolang
    {byo-demo-connector}
                    |__src
                        |__server
                                |__private.key
                        
    ```

3.  Launch the tool.

    ```nolang
    $ npm start
    ```


By default, the web server runs in SSL on port 8080. The **adapterUrl** in your contact center points to this web server (for example, `https://www.myTelephonyDemo.com:8080`).

The previous command also starts the Salesforce Voice REST APIs connector on default port 3030. It’s used for creating voice calls, transcription, and recording.

You can run them on separate terminals using these commands.

```nolang
$ npm run client
$ npm run server
```

## Verify That the Connector Is Loaded

Test that the connector is working.

1.  The `byo-demo-connector` app uses a self-signed certificate, so get your web browser to accept a self-signed certificate.

    1.  Open the `byo-demo-connector` app URL (for example, `https://serverURL:8080/remote.html`) in a separate tab.
    2.  Click through any warnings for untrusted certificates.
2.  Log in to Salesforce as one of the users in the contact center.
3.  Log in to the Omni-Channel utility and change the rep status to **Available**.

    ![Rep call controls](https://developer.salesforce.com/media/voice-pt-dev-guide/call_controls.png)

    Open the Browser Debugger and make sure that you see messages from the connector. The messages start with `[sdk]` or `[connector]`.

    ![Browser debugger](https://developer.salesforce.com/media/voice-pt-dev-guide/browser_debugger.png)


## Demo Connector Storage

In version Summer ’26 and later, the demo connector uses a server-side storage architecture instead of browser localStorage.

Architecture components:

-   RemoteStorage Class: Abstraction layer for storage operations
-   REST API endpoints: `GET/POST /api/users/{username}/{storageKey}`
-   Context-Based Storage: Data scoped per username
-   Asynchronous operations: All storage methods return promises

Storage keys:

-   `activeCalls`: Active phone calls
-   `agentConfig`: Rep phone configuration such as softphone and desk phone selection
-   `capabilities`: Rep capabilities such as mute, record, merge
-   `contactTypes`: Available contact types for add participant
-   `callInfo`: Current call information

**important:** The demo connector uses in-memory storage that resets at server restart. For production implementations, use persistent storage.

Use these curl commands to debug and locally test the demo connector. The commands query the in-memory storage for development purposes. Don't use these API patterns in your production connector implementation.

Query storage with a REST API, where `{username}` is in the format `john.doe@example.com`:

```nolang
# Get active calls for a user
curl http://localhost:8080/api/users/{username}/activeCalls

# Get rep configuration
curl http://localhost:8080/api/users/{username}/agentConfig

# Get capabilities
curl http://localhost:8080/api/users/{username}/capabilities

```

Store data with a REST API:

```nolang
# Set agent configuration
curl -X POST http://localhost:8080/api/users/{username}/agentConfig \
  -H "Content-Type: application/json" \
  -d '{"phones":["SOFT_PHONE","DESK_PHONE"],"selectedPhone":{"type":"SOFT_PHONE"}}'

```

To migrate to version Summer ’26 and later, update how you’re handling storage. If you've customized the demo connector code for your own custom connector implementation, check your integration and make these updates.

-   All storage operations are async (use `await`).
-   Methods like `getActiveCallsObj()` and `handleSocketMessage()` are async.
-   Replace localStorage calls with `remoteStorage.getItem()` and `remoteStorage.setItem()`.

## Debug the Demo Connector

In version Summer ’26 and later, use a REST API to debug the demo connector.

Query storage state with REST API :

```nolang
# Check active calls
curl http://localhost:8080/api/users/{username}/activeCalls

# Check rep configuration
curl http://localhost:8080/api/users/{username}/agentConfig

# Check capabilities
curl http://localhost:8080/api/users/{username}/capabilities

# Check call info
curl http://localhost:8080/api/users/{username}/callInfo

```

Example response:

```nolang
{
  "username": "john.doe@example.com",
  "storageKey": "agentConfig",
  "value": {
    "phones": ["SOFT_PHONE", "DESK_PHONE"],
    "selectedPhone": {
      "type": "SOFT_PHONE"
    }
  }
}

```

**See Also**  


-   [*GitHub:* Demo Connector](https://github.com/salesforce-misc/byo-demo-connector)

