---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 55473dea6c77c2c0e78a34f9b1cc8a0af7fca6f22d1c133815de5c21fe78d623
title: Learn More About EMP Connector
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-streaming/guides/api-streaming/code-examples/code-sample-java-emp-connector.md
canonical_url: https://developer.salesforce.com/docs/platform/api-streaming/guide/code-sample-java-emp-connector.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ff83980f954a3a93c368358a77e5b4f09047207ae2c1070b81c9ec3d0dc5b110
products:
  - Salesforce Platform
---

# Learn More About EMP Connector

Let’s take a closer look at the components of EMP Connector.

## Authenticating

The `LoginExample` class logs in to production by default using the passed-in user-credential information.

After initial authentication, `LoginExample` reauthenticates the user if the authentication becomes invalid, such as when a Salesforce session is invalidated or an access token is revoked. `LoginExample` listens to `401::Authentication invalid` error messages that Streaming API sends when the authentication is no longer valid. The class reauthenticates after a 401 error is received. The token provider performs the reauthentication and is set using the `EmpConnector.setBearerTokenProvider()` method.

```java
BearerTokenProvider tokenProvider = new BearerTokenProvider(() -> {
    try {
        return login(argv[0], argv[1]);
    } catch (Exception e) {
        e.printStackTrace(System.err);
        System.exit(1);
        throw new RuntimeException(e);
    }
});

BayeuxParameters params = tokenProvider.login();
// . . . 
connector.setBearerTokenProvider(tokenProvider);
```

For OAuth authentication, the `BearerTokenExample` uses the `BayeuxParameters` constructor to override the methods in the `BayeuxParameters` class and provides the token and URL values.

```java
BayeuxParameters params = new BayeuxParameters() {

    @Override
    public String bearerToken() {
        return "<token>";
    }

    @Override
    public URL host() {
        try {
            return new URL("<URL>");
        } catch (MalformedURLException e) {
            throw new IllegalArgumentException(
                String.format("Unable to create url: %s", argv[0]), e);
        }
    }
};
```

**note:** `BearerTokenExample` doesn’t support reauthentication, but you can add this support. Reauthentication is implemented only in `LoginExample` and `DevLoginExample`.

## Listening to Events

To listen to events, the connector uses the Java event in a lambda expression. This statement prints the event message to the output for each received event notification. Place this statement before the statement that subscribes to the channel.

```java
Consumer<Map<String, Object>> consumer = event -> System.out.println(
        String.format("Received:\n%s", JSON.toString(event)));
```

## Subscribing to a Channel

The `EmpConnector` class is the main class that exposes the functionality of starting a connection and subscribing. The class contains functions to create a connection, subscribe to a channel, cancel a subscription, and stop a connection.

```java
// Instantiate the EMP connector
EmpConnector connector = new EmpConnector(params);

connector.setBearerTokenProvider(tokenProvider);

// Wait for handshake with Streaming API
connector.start().get(5, TimeUnit.SECONDS);

// Subscribe to a channel
// Block and wait for the subscription to succeed for 5 seconds
TopicSubscription subscription = connector.subscribe("<Channel_Name>", 
    replayFrom, consumer).get(5, TimeUnit.SECONDS);

```

To end a subscription, call these functions.

```java
// Cancel a subscription
subscription.cancel();

// Stop the connector
connector.stop();

```

## Debug Logging

To aid in debugging, the `LoggingListener` class logs Bayeux messages to the console. `BearerTokenExample` and `DevLoginExample` use logging but not `LoginExample`. `DevLoginExample` is part of the EMP Connector GitHub project, but is not covered in this walkthrough. For more information, see the [EMP Connector Readme page](https://github.com/forcedotcom/EMP-Connector).

