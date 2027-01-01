---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b2cf207ae0fb7b3d7bab656b0bab42238cc6df169332f1a5efd23a6133a2fce7
title: Access a Slack Client
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforce-slack-sdk/apex-slack-sdk/guides/apex_ref/apex_ref_client_access.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-slack-sdk/guide/apex_ref_client_access.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4c23b919c2bbbd8b978bdd11af0f9c25a7c1da4a9403f07a09e01a3cdd769693
products:
  - Slack
---
# Access a Slack Client

Use these Apex classes to get access to a Slack client.

**note:** The following methods are deprecated on the App.apex class: `getConnectedSalesforceUserId`, `getConnectedSalesforceUserIdMap`,`getConnectedSlackUserId`,
`getConnectedSlackUserIdMap`. The `Slack.App` class required that you access the listed methods within the context of an Apex Slack app. In the Summer ’23 release,
the [UserMappingService](https://developer.salesforce.com/docs/platform/salesforce-slack-sdk/apex_ref/apex_ref_usermapping_service.md) class exposes these methods without requiring app context. Use the UserMappingService methods instead for an accurate picture of your org mappings.

## App Class

The `Slack.App` class represents a Slack app that enables interacting with a user or bot.

**Usage**

Use the [`Slack.RunnableHandler Interface`](https://developer.salesforce.com/docs/platform/salesforce-slack-sdk/guide/apex_ref_runnablehandler.md) to create an instance of the Slack client.

```java
// Extend the dispatcher (e.g. EventDispatcher, SlashCommandDispatcher, etc.)
// Invoke the ActionHandler and implement the RunnableHandler interface
public class EventDispatcherEventExample extends Slack.EventDispatcher {
    public override Slack.ActionHandler invoke(Slack.EventParameters parameters, Slack.RequestContext context) {
        return Slack.ActionHandler.ack(new Handler(parameters, context));
    }

    public class Handler implements Slack.RunnableHandler {
        Slack.EventParameters parameters;
        Slack.RequestContext context;

        public Handler(Slack.EventParameters parameters, Slack.RequestContext context) {
            this.parameters = parameters;
            this.context = context;
        }

        public void run() {
            Slack.App app = Slack.App.MySlackApp.get();

            // Create an instance of a Slack client
            Slack.BotClient client = app.getBotClientForTeam(this.context.getTeamId());
        }
    }
}
```

Create an instance of a Slack client depending on the [permission scopes](https://developer.salesforce.com/docs/platform/salesforce-slack-sdk/build/scopes.md) you're using.

- [Work with a Slack App Client](https://developer.salesforce.com/docs/platform/salesforce-slack-sdk/guide/apex_ref_client.md)
- [Work with a Slack Bot Client](https://developer.salesforce.com/docs/platform/salesforce-slack-sdk/guide/apex_ref_client_bot.md)
- [Work with a Slack User Client](https://developer.salesforce.com/docs/platform/salesforce-slack-sdk/guide/apex_ref_client_user.md)

### App Methods

The following are methods for `Slack.App`.

#### getAppKey()

Gets the Slack app key, also known as the Slack app ID.

**Signature**

```java
public String getAppKey()
```

**Return Value**

Type: String

#### getAppClient()

Reserved for future use. Returns a client to invoke Slack API methods as the Slack app in this context.

**Signature**

```java
public Slack.AppClient getAppClient()
```

**Return Value**

Type: [Slack.AppClient](https://developer.salesforce.com/docs/platform/salesforce-slack-sdk/guide/apex_ref_client.md)

#### getBotClientForTeam(teamId)

Returns a client to invoke Slack API methods as a Slack bot user for the app in the given team.

**Signature**

```java
public Slack.BotClient getBotClientForTeam(String teamId)

```

**Parameters**

_teamId_

Type: String

The Slack workspace ID used to retrieve the client

**Return Value**

Type: [Slack.BotClient](https://developer.salesforce.com/docs/platform/salesforce-slack-sdk/guide/apex_ref_client_bot.md)

#### getUserClientForTeam(teamId, slackUserId)

Returns a client to invoke Slack API methods as a Slack user for the app in the given team.

**Signature**

```java
public Slack.UserClient getUserClientForTeam(String teamId, String slackUserId)
```

**Parameters**

_teamId_

Type: String

The Slack workspace ID used to retrieve the client.

_slackUserId_

Type: String

The Slack user ID used to retrieve the client.

**Return Value**

Type: [Slack.UserClient](https://developer.salesforce.com/docs/platform/salesforce-slack-sdk/guide/apex_ref_client_user.md)

#### getConnectedSalesforceUserId(teamId, slackUserId)

Gets the Salesforce user ID for a given Slack user ID within a Slack workspace.

**Signature**

```java
public String getConnectedSalesforceUserId(
  String teamId,
  String slackUserId
)
```

**Parameters**

_teamId_

Type: String

The team ID used to retrieve the Salesforce user ID.

_slackUserId_

Type: String

The Slack user ID used to retrieve the Salesforce user ID.

**Return Value**

Type: String

#### getConnectedSalesforceUserIdMap(teamId, slackUserIds)

Gets the Salesforce user IDs given a list of Slack user IDs in a Slack workspace for a specific Slack app. If at least one successful mapping is possible, then the returned map contains an entry for each supplied Slack user ID.

**Signature**

```java
public Map<String, String> getConnectedSalesforceUserIdMap(
  String teamId,
  List<String> slackUserIds
)
```

**Parameters**

_teamId_

Type: String

The Slack team ID associated with the Salesforce user IDs.

_slackUserIds_

Type: List\<String\>

Map of Slack user ID and Salesforce user ID.

**Return Value**

Type: Map<String, String>

#### getConnectedSlackUserId(teamId, salesforceUserId)

Gets the Slack user ID for a given Salesforce ID within a Slack workspace.

**Signature**

```java
public String getConnectedSlackUserId(
  String teamId,
  String salesforceUserId
)
```

**Parameters**

_teamId_

Type: String

The Slack team ID associated with the Slack user ID.

_salesforceUserId_

Type: String

The Salesforce user ID associated with the Slack user ID.

**Return Value**

Type: String

#### getConnectedSlackUserIdMap(teamId, salesforceUserIds)

Gets the Slack user mappings given a list of Salesforce User IDs in a Slack workspace for a specific Slack app. If at least one successful mapping is possible, then the returned map contains an entry for each supplied Salesforce user ID.

**Signature**

```java
public Map<String, String> getConnectedSlackUserIdMap(
  String teamId,
  List<String> salesforceUserIds
)
```

**Parameters**

_teamId_

Type: String

The Slack team ID associated with the Slack user ID.

_salesforceUserIds_

Type: List\<String\>

The Salesforce user IDs associated with the Slack user ID.
