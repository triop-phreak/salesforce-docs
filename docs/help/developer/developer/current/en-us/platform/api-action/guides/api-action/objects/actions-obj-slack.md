---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 62af49f5a7b47ac9f398bf183f0ffc252d183dd954edfbb8a770b0428d8c0a38
title: Slack Actions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-action/guides/api-action/objects/actions-obj-slack.md
canonical_url: https://developer.salesforce.com/docs/platform/api-action/guide/actions-obj-slack.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2f1efad978a21ba221078a423e903385d505cf8837e820aeafbed86fd8f48a5a
products:
  - Salesforce Platform
---

# Slack Actions

Manage Slack channels, channel members, and messages.

## Supported REST HTTP Methods

REST methods aren't currently supported for Slack actions.

**URI:** Get a list of available Slack actions: `/services/data/vXX.X/actions/standard/slack_action_name`

**Formats:** JSON, XML

**HTTP Methods:** GET, HEAD, POST

**Authentication:** `Authorization: Bearer token`

## Archive Slack Channel

Archive a Slack channel. Available in API version 54.0.

This action is available only if you enable the connection to Slack in Setup and the user who runs the flow is connected to Slack. Otherwise, the action fails.

URI: `/services/data/vXX.X/actions/standard/slackArchiveChannel`

|Input|Type|Description|
|-----|----|-----------|
|`slackAppIdForToken`|string|Required. Specifies the ID of the Slack app that executes the action. The flow uses the `slackAppIdForToken`, `slackWorkspaceIdForToken`, and `userIdForToken` values to retrieve an access token.|
|`slackWorkspaceIdForToken`|string|Required. Specifies the ID of the Slack workspace where the Slack app is installed. The flow uses the `slackAppIdForToken`, `slackWorkspaceIdForToken`, and `userIdForToken` values to retrieve an access token. You can obtain the Slack workspace ID by logging in to Slack.com and launching Slack in your browser. The workspace ID is the penultimate parameter in the URL. For example, in this URL, the workspace ID is `T01234ABCDE`: `https://app.slack.com/client/T01234ABCDE/C56789FGHIJ`.|
|`userIdForToken`|string|Specifies the Salesforce user ID of the user that the flow uses to connect to Slack. If you don't specify a user ID, the Slack app executes the action. The user or Slack app that executes the action must be a member of the channel. The flow uses the `slackAppIdForToken`, `slackWorkspaceIdForToken`, and `userIdForToken` values to retrieve an access token.|
|`slackChannelId`|string|Required. Specifies the ID of the Slack channel to execute the action on. It's also known as the Slack conversation ID. You can obtain the Slack conversation ID by logging in to Slack.com and launching Slack in your browser. The conversation ID is the last parameter in the URL. For example, in this URL, the conversation ID is `C56789FGHIJ`: `https://app.slack.com/client/T01234ABCDE/C56789FGHIJ`.|

## Check Users Are Connected to Slack

Determine whether a collection of Salesforce users is connected to a given Slack app. Available in API version 54.0.

This action is available only if you enable the connection to Slack in Setup. Otherwise, the action fails. Additionally, the user that initiates the flow and any users impacted by the action must have logged in to a Salesforce Slack app at least one time.

URI: `/services/data/vXX.X/actions/standard/slackCheckUsersAreConnectedToSlack`

|Input|Type|Description|
|-----|----|-----------|
|`slackAppIdForToken`|string|Required. Specifies the ID of the Slack app that executes the action. The flow uses the `slackAppIdForToken`, `slackWorkspaceIdForToken`, and `userIdForToken` values to retrieve an access token.|
|`slackWorkspaceIdForToken`|string|Required. Specifies the ID of the Slack workspace where the Slack app is installed. The flow uses the `slackAppIdForToken`, `slackWorkspaceIdForToken`, and `userIdForToken` values to retrieve an access token. You can obtain the Slack workspace ID by logging in to Slack.com and launching Slack in your browser. The workspace ID is the penultimate parameter in the URL. For example, in this URL, the workspace ID is `T01234ABCDE`: `https://app.slack.com/client/T01234ABCDE/C56789FGHIJ`.|
|`userIdsToCheck`|string|Required. Specifies the collection resource that contains the Salesforce user IDs to check. The maximum number of user IDs is 1,000.|

|Output|Type|Description|
|------|----|-----------|
|`userIdsConnectedTo Slack`|string|The Salesforce user IDs connected to Slack.|
|`userIdsNotConnectedTo Slack`|string|The Salesforce user IDs that aren't connected to Slack.|

## Create a Slack Channel

Create a Slack channel. Available in API version 54.0.

This action is available only if you enable the connection to Slack in Setup and the user who runs the flow is connected to Slack. Otherwise, the action fails.

URI: `/services/data/vXX.X/actions/standard/slackCreateChannel`

|Input|Type|Description|
|-----|----|-----------|
|`slackAppIdForToken`|string|Required. Specifies the ID of the Slack app that executes the action. The flow uses the `slackAppIdForToken`, `slackWorkspaceIdForToken`, and `userIdForToken` values to retrieve an access token.|
|`slackWorkspaceIdForToken`|string|Required. Specifies the ID of the Slack workspace where the Slack app is installed. The flow uses the `slackAppIdForToken`, `slackWorkspaceIdForToken`, and `userIdForToken` values to retrieve an access token. You can obtain the Slack workspace ID by logging in to Slack.com and launching Slack in your browser. The workspace ID is the penultimate parameter in the URL. For example, in this URL, the workspace ID is `T01234ABCDE`: `https://app.slack.com/client/T01234ABCDE/C56789FGHIJ`.|
|`userIdForToken`|string|Specifies the Salesforce user ID of the user that the flow uses to connect to Slack. If you don't specify a user ID, the Slack app executes the action. The user or Slack app that executes the action must be a member of the channel. The flow uses the `slackAppIdForToken`, `slackWorkspaceIdForToken`, and `userIdForToken` values to retrieve an access token.|
|`slackChannelName`|string|Required. Specifies the name of the new Slack channel.|
|`isChannelPrivate`|boolean|Indicates whether the new channel is private. For more information about channel types, see [https://slack.com/help/articles/360017938993-What-is-a-channel](https://slack.com/help/articles/360017938993-What-is-a-channel). The default value is `false`.|
|`slackWorkspaceIdForChannel`|string|Specifies the ID of the workspace that contains the new channel.|

|Output|Type|Description|
|------|----|-----------|
|`slackChannelId`|string|The ID of the new channel.|

## Edit Slack Message

Edit a message that was previously sent to Slack.

This action is available only if you enable the connection to Slack in Setup and the user who runs the flow is connected to Slack. Otherwise, the action fails.

URI: `/services/data/vXX.X/actions/standard/slackUpdateMessage`

|Input|Type|Description|
|-----|----|-----------|
|`slackAppIdForToken`|string|Required. Specifies the ID of the Slack app that executes the action. The Slack app must be a member of the conversation that contains the message to edit. The flow uses the `slackAppIdForToken`, `slackWorkspaceIdForToken`, and `userIdForToken` values to retrieve an access token.|
|`slackWorkspaceIdForToken`|string|Required. Specifies the ID of the Slack workspace where the Slack app is installed. The flow uses the `slackAppIdForToken`, `slackWorkspaceIdForToken`, and `userIdForToken` values to retrieve an access token. You can obtain the Slack workspace ID by logging in to Slack.com and launching Slack in your browser. The workspace ID is the penultimate parameter in the URL. For example, in this URL, the workspace ID is `T01234ABCDE`: `https://app.slack.com/client/T01234ABCDE/C56789FGHIJ`.|
|`userIdForToken`|string|Specifies the Salesforce user ID of the user that the flow uses to connect to Slack. If you don't specify a user ID, the Slack app executes the action. The user or Slack app that executes the action must be a member of the channel. The flow uses the `slackAppIdForToken`, `slackWorkspaceIdForToken`, and `userIdForToken` values to retrieve an access token.|
|`slackConversationId`|string|Required. Specifies the ID of the channel or direct message to send the message to. Alternatively, specify a Slack user ID if the message was sent to the user via the Messages tab of the Slack app. You can obtain the Slack conversation ID by logging in to Slack.com and launching Slack in your browser. The conversation ID is the last parameter in the URL. For example, in this URL, the conversation ID is `C56789FGHIJ`: `https://app.slack.com/client/T01234ABCDE/C56789FGHIJ`.|
|`slackMessage`|string|Required. Specifies the message to send. For best results, include no more than 4,000 characters. Slack truncates messages containing more than 40,000 characters. Enter a value or select a resource.|
|`slackMessageTimestamp`|string|Required. Specifies the timestamp of the sent message, for example, `1234567890.123456`. The numerals before the period character (.) specify a Unix timestamp. The numerals after the period character specify microseconds. You can store the Slack Message Timestamp output parameter of the Send Slack Message, Edit Slack Message, or Send Message To Launch Flow (Beta) action as a resource to use later.|
|`viewApiName`|string|Specifies the API name of the view that the message is sent with.|
|`recordId`|string|Specifies the Salesforce record ID to send to the view.|

|Output|Type|Description|
|------|----|-----------|
|`slackMessageTimestamp`|string|The timestamp of the sent message.|

## Get Information About Slack Conversation

Retrieve the name of a Slack channel and find out whether it's archived. Archived channels are closed to new activity, but users can still view and search an archived channel's message history. Available in API version 54.0.

This action is available only if you enable the connection to Slack in Setup and the user who runs the flow is connected to Slack. Otherwise, the action fails.

URI: `/services/data/vXX.X/actions/standard/slackGetConversationInfo`

|Input|Type|Description|
|-----|----|-----------|
|`slackAppIdForToken`|string|Required. Specifies the ID of the Slack app that executes the action. The flow uses the `slackAppIdForToken`, `slackWorkspaceIdForToken`, and `userIdForToken` values to retrieve an access token.|
|`slackWorkspaceIdForToken`|string|Required. Specifies the ID of the Slack workspace where the Slack app is installed. The flow uses the `slackAppIdForToken`, `slackWorkspaceIdForToken`, and `userIdForToken` values to retrieve an access token. You can obtain the Slack workspace ID by logging in to Slack.com and launching Slack in your browser. The workspace ID is the penultimate parameter in the URL. For example, in this URL, the workspace ID is `T01234ABCDE`: `https://app.slack.com/client/T01234ABCDE/C56789FGHIJ`.|
|`userIdForToken`|string|Specifies the Salesforce user ID of the user that the flow uses to connect to Slack. If you don't specify a user ID, the Slack app executes the action. The user or Slack app that executes the action must be a member of the channel. The flow uses the `slackAppIdForToken`, `slackWorkspaceIdForToken`, and `userIdForToken` values to retrieve an access token.|
|`slackConversationId`|string|Required. Specifies the ID of the channel to obtain information about. You can obtain the Slack conversation ID by logging in to Slack.com and launching Slack in your browser. The conversation ID is the last parameter in the URL. For example, in this URL, the conversation ID is `C56789FGHIJ`: `https://app.slack.com/client/T01234ABCDE/C56789FGHIJ`.|

|Output|Type|Description|
|------|----|-----------|
|`slackConversationId`|string|The ID of the channel that you retrieved information about.|
|`slackConversationName`|string|The name of the channel that you retrieved information about.|
|`isConversationArchived`|boolean|Indicates whether the channel is archived.|

## Invite Users to Slack Channel

Add users who are connected to a given Slack app to a Slack channel or direct message. Available in API version 54.0.

This action is available only if you enable the connection to Slack in Setup and the user who runs the flow is connected to Slack. Otherwise, the action fails. Additionally, the user that initiates the flow and any users impacted by the action must have logged in to a Salesforce Slack app at least one time.

URI: `/services/data/vXX.X/actions/standard/slackInviteUsersToChannel`

|Input|Type|Description|
|-----|----|-----------|
|`slackAppIdForToken`|string|Required. Specifies the ID of the Slack app that executes the action. The flow uses the `slackAppIdForToken`, `slackWorkspaceIdForToken`, and `userIdForToken` values to retrieve an access token.|
|`slackWorkspaceIdForToken`|string|Required. Specifies the ID of the Slack workspace where the Slack app is installed. The flow uses the `slackAppIdForToken`, `slackWorkspaceIdForToken`, and `userIdForToken` values to retrieve an access token. You can obtain the Slack workspace ID by logging in to Slack.com and launching Slack in your browser. The workspace ID is the penultimate parameter in the URL. For example, in this URL, the workspace ID is `T01234ABCDE`: `https://app.slack.com/client/T01234ABCDE/C56789FGHIJ`.|
|`userIdForToken`|string|Specifies the Salesforce user ID of the user that the flow uses to connect to Slack. If you don't specify a user ID, the Slack app executes the action. The user or Slack app that executes the action must be a member of the channel. The flow uses the `slackAppIdForToken`, `slackWorkspaceIdForToken`, and `userIdForToken` values to retrieve an access token.|
|`slackChannelId`|string|Required. Specifies the ID of the Slack channel to execute the action on. It's also known as the Slack conversation ID. You can obtain the Slack conversation ID by logging in to Slack.com and launching Slack in your browser. The conversation ID is the last parameter in the URL. For example, in this URL, the conversation ID is `C56789FGHIJ`: `https://app.slack.com/client/T01234ABCDE/C56789FGHIJ`.|
|`slackWorkspaceIdForChannel`|string|Specifies the ID of the workspace that contains the channel to invite users to.|
|`userIdsToInvite`|string|Required. Specifies the collection resource that contains the Salesforce user IDs of the users to invite.|

## Pin or Unpin Slack Message

Pin or unpin a message in a Slack channel or direct message. Pin messages so that they're readily available from the conversation header. Available in API version 54.0.

This action is available only if you enable the connection to Slack in Setup and the user who runs the flow is connected to Slack. Otherwise, the action fails.

URI: `/services/data/vXX.X/actions/standard/slackPinMessage`

|Input|Type|Description|
|-----|----|-----------|
|`slackAppIdForToken`|string|Required. Specifies the ID of the Slack app that executes the action. The Slack app must be a member of the conversation that contains the message to pin or unpin. The flow uses the `slackAppIdForToken`, `slackWorkspaceIdForToken`, and `userIdForToken` values to retrieve an access token.|
|`slackWorkspaceIdForToken`|string|Required. Specifies the ID of the Slack workspace where the Slack app is installed. The flow uses the `slackAppIdForToken`, `slackWorkspaceIdForToken`, and `userIdForToken` values to retrieve an access token. You can obtain the Slack workspace ID by logging in to Slack.com and launching Slack in your browser. The workspace ID is the penultimate parameter in the URL. For example, in this URL, the workspace ID is `T01234ABCDE`: `https://app.slack.com/client/T01234ABCDE/C56789FGHIJ`.|
|`userIdForToken`|string|Specifies the Salesforce user ID of the user that the flow uses to connect to Slack. If you don't specify a user ID, the Slack app executes the action. The user or Slack app that executes the action must be a member of the channel. The flow uses the `slackAppIdForToken`, `slackWorkspaceIdForToken`, and `userIdForToken` values to retrieve an access token.|
|`slackConversationId`|string|Required. Specifies the ID of the Slack channel to execute the action on. You can obtain the Slack conversation ID by logging in to Slack.com and launching Slack in your browser. The conversation ID is the last parameter in the URL. For example, in this URL, the conversation ID is `C56789FGHIJ`: `https://app.slack.com/client/T01234ABCDE/C56789FGHIJ`.|
|`slackMessageTimestamp`|string|Required. Specifies the timestamp of the sent message, for example, `1234567890.123456`. The numerals before the period character (.) specify a Unix timestamp. The numerals after the period character specify microseconds.|
|`doesPinMessage`|boolean|Required. Indicates whether to pin the message to the conversation header. A value of true pins the message. A value of false unpins the message.|

## Send Slack Message

Send a message to a Slack channel or direct message. Available in API version 54.0.

This action is available only if you enable the connection to Slack in Setup and the user who runs the flow is connected to Slack. Otherwise, the action fails.

URI: `/services/data/vXX.X/actions/standard/slackPostMessage`

|Input|Type|Description|
|-----|----|-----------|
|`slackAppIdForToken`|string|Required. Specifies the ID of the Slack app that executes the action. The flow uses the `slackAppIdForToken`, `slackWorkspaceIdForToken`, and `userIdForToken` values to retrieve an access token.|
|`slackWorkspaceIdForToken`|string|Required. Specifies the ID of the Slack workspace where the Slack app is installed. The flow uses the `slackAppIdForToken`, `slackWorkspaceIdForToken`, and `userIdForToken` values to retrieve an access token. You can obtain the Slack workspace ID by logging in to Slack.com and launching Slack in your browser. The workspace ID is the penultimate parameter in the URL. For example, in this URL, the workspace ID is `T01234ABCDE`: `https://app.slack.com/client/T01234ABCDE/C56789FGHIJ`.|
|`userIdForToken`|string|Specifies the Salesforce user ID of the user that the flow uses to connect to Slack. If you don't specify a user ID, the Slack app executes the action. The user or Slack app that executes the action must be a member of the channel. The flow uses the `slackAppIdForToken`, `slackWorkspaceIdForToken`, and `userIdForToken` values to retrieve an access token.|
|`slackConversationId`|string|Required. Specifies the ID of the Slack channel to execute the action on. You can obtain the Slack conversation ID by logging in to Slack.com and launching Slack in your browser. The conversation ID is the last parameter in the URL. For example, in this URL, the conversation ID is `C56789FGHIJ`: `https://app.slack.com/client/T01234ABCDE/C56789FGHIJ`.|
|`slackBotName`|string|Specifies the name of the bot that sends the message in Slack.|
|`slackMessage`|string|Required. Specifies the message to send. For best results, include no more than 4,000 characters. Slack truncates messages containing more than 40,000 characters. Enter a value or select a resource.|
|`viewApiName`|string|Specifies the API name of the view that the message is sent with.|
|`recordId`|string|Specifies the Salesforce record ID to send to the view.|
|`slackMessageTimestamp`|string|Required. Specifies the timestamp of the sent message, for example, `1234567890.123456`. The numerals before the period character (.) specify a Unix timestamp. The numerals after the period character specify microseconds. You can store the Slack Message Timestamp output parameter of the Send Slack Message, Edit Slack Message, or Send Message To Launch Flow (Beta) action as a resource to use later.|

|Output|Type|Description|
|------|----|-----------|
|`slackMessageTimestamp`|string|The timestamp of the sent message.|

## Send Slack Message to Launch Flow (Beta)

Send a message to a Slack channel or direct message that includes a button from which a recipient can launch a screen flow. Available in API version 55.0.

This action is available only if you enable the connection to Slack in Setup and the user who runs the flow is connected to Slack. Otherwise, the action fails.

URI: `/services/data/vXX.X/actions/standard/slackSendMessageToLaunchFlow`

|Input|Type|Description|
|-----|----|-----------|
|`slackAppIdForToken`|string|Required. Specifies the ID of the Slack app that executes the action. The flow uses the `slackAppIdForToken`, `slackWorkspaceIdForToken`, and `userIdForToken` values to retrieve an access token.|
|`slackWorkspaceIdForToken`|string|Required. Specifies the ID of the Slack workspace where the Slack app is installed. The flow uses the `slackAppIdForToken`, `slackWorkspaceIdForToken`, and `userIdForToken` values to retrieve an access token. You can obtain the Slack workspace ID by logging in to Slack.com and launching Slack in your browser. The workspace ID is the penultimate parameter in the URL. For example, in this URL, the workspace ID is `T01234ABCDE`: `https://app.slack.com/client/T01234ABCDE/C56789FGHIJ`.|
|`userIdForToken`|string|Specifies the Salesforce user ID of the user that the flow uses to connect to Slack. If you don't specify a user ID, the Slack app executes the action. The user or Slack app that executes the action must be a member of the channel. The flow uses the `slackAppIdForToken`, `slackWorkspaceIdForToken`, and `userIdForToken` values to retrieve an access token.|
|`slackConversationId`|string|Required. Specifies the ID of the Slack channel to execute the action on. You can obtain the Slack conversation ID by logging in to Slack.com and launching Slack in your browser. The conversation ID is the last parameter in the URL. For example, in this URL, the conversation ID is `C56789FGHIJ`: `https://app.slack.com/client/T01234ABCDE/C56789FGHIJ`.|
|`slackBotName`|string|Specifies the name of the bot that sends the message in Slack.|
|`slackMessage`|string|Required. Specifies the message to send. For best results, include no more than 4,000 characters. Slack truncates messages containing more than 40,000 characters. Enter a value or select a resource.|
|`slackButtonLabel`|string|Required. Specifies the label for the button that appears below the message. The user clicks the button to launch the flow from Slack.|
|`slackMessageTimestamp`|string|Required. Specifies the timestamp of the sent message, for example, `1234567890.123456`. The numerals before the period character (.) specify a Unix timestamp. The numerals after the period character specify microseconds. You can store the Slack Message Timestamp output parameter of the Send Slack Message, Edit Slack Message, or Send Message To Launch Flow (Beta) action as a resource to use later.|

|Output|Type|Description|
|------|----|-----------|
|`slackMessageTimestamp`|string|The timestamp of the sent message.|

**See Also**  


-   [*Salesforce for Slack Integrations* : Enable Salesforce for Slack Integrations](https://help.salesforce.com/s/articleView?id=slack.slack_apps_enable.htm&type=5)
-   [*Salesforce Admins*: How Admins Can Connect Salesforce and Slack](https://admin.salesforce.com/blog/2021/how-admins-can-connect-salesforce-and-slack)

