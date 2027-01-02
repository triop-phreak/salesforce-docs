---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5b19475c04cfc943cc20ec06223d7cdd624ac298c4bc6fdb7d345891fdc78f8a
title: ChatterMessages Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/classes/apex-connectapi-chattermessages-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-chattermessages-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2b10e8196a14c44352322daf404eed85ac8692a962e3bbaf311ea673de138a03
products:
  - Salesforce Platform
---

# ChatterMessages Class

Get, send, search, and reply to private messages. You can also get and search private conversations, mark conversations as read, and get a count of unread private messages.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## Usage

Private messages and direct messages are different features. Direct messages are newer and offer a richer feature set for private communication in Experience Cloud sites. Direct messages are a capability within Chatter feeds. To work with direct messages, use the [ChatterFeeds Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-chatterfeeds-static-methods.md#chatterfeeds-class).

## ChatterMessages Methods

These methods are for `ChatterMessages`. All methods are static.

All methods in this class require Chatter and are subject to the per user, per namespace, per hour rate limit.

-   **[getConversation(conversationId)](#getconversationconversationid)**  


    Get a conversation.

-   **[getConversation(conversationId, pageParam, pageSize)](#getconversationconversationid-pageparam-pagesize)**  


    Get a page of a conversation.

-   **[getConversation(communityId, conversationId)](#getconversationcommunityid-conversationid)**  


    Get a conversation from an Experience Cloud site.

-   **[getConversation(communityId, conversationId, pageParam, pageSize)](#getconversationcommunityid-conversationid-pageparam-pagesize)**  


    Get a page of a conversation from an Experience Cloud site.

-   **[getConversations()](#getconversations)**  


    Get the most recent conversations.

-   **[getConversations(pageParam, pageSize)](#getconversationspageparam-pagesize)**  


    Get a page of conversations.

-   **[getConversations(communityId)](#getconversationscommunityid)**  


    Get the most recent conversations from an Experience Cloud site.

-   **[getConversations(communityId, pageParam, pageSize)](#getconversationscommunityid-pageparam-pagesize)**  


    Get a page of conversations from an Experience Cloud site.

-   **[getMessage(messageId)](#getmessagemessageid)**  


    Get a message.

-   **[getMessage(communityId, messageId)](#getmessagecommunityid-messageid)**  


    Get a message from an Experience Cloud site.

-   **[getMessages()](#getmessages)**  


    Get the most recent messages.

-   **[getMessages(pageParam, pageSize)](#getmessagespageparam-pagesize)**  


    Get a page of messages.

-   **[getMessages(communityId)](#getmessagescommunityid)**  


    Get the most recent messages from an Experience Cloud site.

-   **[getMessages(communityId, pageParam, pageSize)](#getmessagescommunityid-pageparam-pagesize)**  


    Get a page of messages from an Experience Cloud site.

-   **[getUnreadCount()](#getunreadcount)**  


    Get the number of conversations that are marked unread.

-   **[getUnreadCount(communityId)](#getunreadcountcommunityid)**  


    Get the number of conversations that are marked unread in an Experience Cloud site.

-   **[markConversationRead(conversationId, read)](#markconversationreadconversationid-read)**  


    Mark a conversation as read or unread.

-   **[markConversationRead(communityId, conversationID, read)](#markconversationreadcommunityid-conversationid-read)**  


    Mark a conversation as read or unread in an Experience Cloud site.

-   **[replyToMessage(text, inReplyTo)](#replytomessagetext-inreplyto)**  


    Reply to a message.

-   **[replyToMessage(communityId, text, inReplyTo)](#replytomessagecommunityid-text-inreplyto)**  


    Reply to a message in an Experience Cloud site.

-   **[searchConversation(conversationId, q)](#searchconversationconversationid-q)**  


    Get a conversation that matches the search criteria.

-   **[searchConversation(conversationId, pageParam, pageSize, q)](#searchconversationconversationid-pageparam-pagesize-q)**  


    Get a conversation with a page of messages that match the search criteria.

-   **[searchConversation(communityId, conversationId, q)](#searchconversationcommunityid-conversationid-q)**  


    Get a conversation with messages that match the search criteria in an Experience Cloud site.

-   **[searchConversation(communityId, conversationId, pageParam, pageSize, q)](#searchconversationcommunityid-conversationid-pageparam-pagesize-q)**  


    Get a conversation with a page of messages that match the search criteria in an Experience Cloud site.

-   **[searchConversations(q)](#searchconversationsq)**  


    Get conversations in which member names and messages match the search criteria.

-   **[searchConversations(pageParam, pageSize, q)](#searchconversationspageparam-pagesize-q)**  


    Get a page of conversations in which member names and messages match the search criteria.

-   **[searchConversations(communityId, q)](#searchconversationscommunityid-q)**  


    Get conversations in which member names and messages match the search criteria in an Experience Cloud site.

-   **[searchConversations(communityId, pageParam, pageSize, q)](#searchconversationscommunityid-pageparam-pagesize-q)**  


    Get a page of conversations in which member names and messages match the search criteria in an Experience Cloud site.

-   **[searchMessages(q)](#searchmessagesq)**  


    Get messages that match the search criteria.

-   **[searchMessages(pageParam, pageSize, q)](#searchmessagespageparam-pagesize-q)**  


    Get a page of messages that match the search criteria.

-   **[searchMessages(communityId, q)](#searchmessagescommunityid-q)**  


    Get messages that match the search criteria in an Experience Cloud site.

-   **[searchMessages(communityId, pageParam, pageSize, q)](#searchmessagescommunityid-pageparam-pagesize-q)**  


    Get a page of messages that match the search criteria in an Experience Cloud site.

-   **[sendMessage(text, recipients)](#sendmessagetext-recipients)**  


    Send a message to a list of recipients.

-   **[sendMessage(communityId, text, recipients)](#sendmessagecommunityid-text-recipients)**  


    Send a message to a list of recipients in an Experience Cloud site.


### `getConversation(conversationId)`

Get a conversation.

#### API Version

29.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ChatterConversation getConversation(String conversationId)`



#### Parameters

- _conversationId_

    - : Type: String

      ID for the conversation.

#### Return Value

Type: [`ConnectApi.​Chatter​Conversation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-chatterconversation.md)

### `getConversation(conversationId, pageParam, pageSize)`

Get a page of a conversation.

#### API Version

29.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ChatterConversation getConversation(String conversationId, String pageParam, Integer pageSize)`



#### Parameters

- _conversationId_

    - : Type: String

      ID for the conversation.

- _pageParam_

    - : Type: String

      Specifies the page token to use to view a page of information. Page tokens are returned as part of the response class, such as `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

#### Return Value

Type: [`ConnectApi.​Chatter​Conversation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-chatterconversation.md)

### `getConversation(communityId, conversationId)`

Get a conversation from an Experience Cloud site.

#### API Version

30.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ChatterConversation getConversation(String communityId, String conversationId)`



#### Parameters

- _communityId_

    - : Type:String

      ID for an Experience Cloud site, `internal`, or `null`.

- _conversationId_

    - : Type: String

      ID for the conversation.

#### Return Value

Type: [`ConnectApi.​Chatter​Conversation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-chatterconversation.md)

### `getConversation(communityId, conversationId, pageParam, pageSize)`

Get a page of a conversation from an Experience Cloud site.

#### API Version

30.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ChatterConversation getConversation(String communityId, String conversationId, String pageParam, String pageSize)`



#### Parameters

- _communityId_

    - : Type:String

      ID for an Experience Cloud site, `internal`, or `null`.

- _conversationId_

    - : Type: String

      ID for the conversation.

- _pageParam_

    - : Type:String

      Specifies the page token to use to view a page of information. Page tokens are returned as part of the response class, such as `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

#### Return Value

Type: [`ConnectApi.​Chatter​Conversation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-chatterconversation.md)

### `getConversations()`

Get the most recent conversations.

#### API Version

29.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ChatterConversationPage getConversations()`



#### Return Value

Type: [`ConnectApi.​Chatter​ConversationPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-chatterconversationpage.md)

### `getConversations(pageParam, pageSize)`

Get a page of conversations.

#### API Version

29.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ChatterConversationPage getConversations(String pageParam, Integer pageSize)`



#### Parameters

- _pageParam_

    - : Type: String

      Specifies the page token to use to view a page of information. Page tokens are returned as part of the response class, such as `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

#### Return Value

Type: [`ConnectApi.​Chatter​ConversationPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-chatterconversationpage.md)

### `getConversations(communityId)`

Get the most recent conversations from an Experience Cloud site.

#### API Version

30.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ChatterConversationPage getConversations(String communityId)`



#### Parameters

- _communityId_

    - : Type:String

      ID for an Experience Cloud site, `internal`, or `null`.

#### Return Value

Type: [`ConnectApi.​Chatter​ConversationPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-chatterconversationpage.md)

### `getConversations(communityId, pageParam, pageSize)`

Get a page of conversations from an Experience Cloud site.

#### API Version

30.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ChatterConversationPage getConversations(String communityId, String pageParam, Integer pageSize)`



#### Parameters

- _communityId_

    - : Type:String

      ID for an Experience Cloud site, `internal`, or `null`.

- _pageParam_

    - : Type:String

      Specifies the page token to use to view a page of information. Page tokens are returned as part of the response class, such as `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

#### Return Value

Type: [`ConnectApi.​Chatter​ConversationPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-chatterconversationpage.md)

### `getMessage(messageId)`

Get a message.

#### API Version

29.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ChatterMessage getMessage(String messageId)`



#### Parameters

- _messageId_

    - : Type: String

      ID for the message.

#### Return Value

Type: [`ConnectApi.​Chatter​Message`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-chattermessage.md)

### `getMessage(communityId, messageId)`

Get a message from an Experience Cloud site.

#### API Version

30.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ChatterMessage getMessage(String communityId, String messageId)`



#### Parameters

- _communityId_

    - : Type:String

      ID for an Experience Cloud site, `internal`, or `null`.

- _messageId_

    - : Type: String

      ID for the message.

#### Return Value

Type:[`ConnectApi.​Chatter​Message`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-chattermessage.md)

### `getMessages()`

Get the most recent messages.

#### API Version

29.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ChatterMessagePage getMessages()`



#### Return Value

Type: [`ConnectApi.​Chatter​MessagePage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-chattermessagepage.md)

### `getMessages(pageParam, pageSize)`

Get a page of messages.

#### API Version

29.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ChatterMessagePage getMessages(String pageParam, Integer pageSize)`



#### Parameters

- _pageParam_

    - : Type: String

      Specifies the page token to use to view a page of information. Page tokens are returned as part of the response class, such as `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

#### Return Value

Type: [`ConnectApi.​Chatter​MessagePage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-chattermessagepage.md)

### `getMessages(communityId)`

Get the most recent messages from an Experience Cloud site.

#### API Version

30.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ChatterMessagePage getMessages(String communityId)`



#### Parameters

- _communityId_

    - : Type:String

      ID for an Experience Cloud site, `internal`, or `null`.

#### Return Value

Type: [`ConnectApi.​Chatter​MessagePage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-chattermessagepage.md)

### `getMessages(communityId, pageParam, pageSize)`

Get a page of messages from an Experience Cloud site.

#### API Version

30.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ChatterMessagePage getMessages(String communityId, String pageParam, Integer pageSize)`



#### Parameters

- _communityId_

    - : Type:String

      ID for an Experience Cloud site, `internal`, or `null`.

- _pageParam_

    - : Type: String

      Specifies the page token to use to view a page of information. Page tokens are returned as part of the response class, such as `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

#### Return Value

Type: [`ConnectApi.​Chatter​MessagePage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-chattermessagepage.md)

### `getUnreadCount()`

Get the number of conversations that are marked unread.

#### API Version

29.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.UnreadConversationCount getUnreadCount()`



#### Return Value

Type: [`ConnectApi.​​UnreadConversationCount`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-unreadmessagecount.md)

If there are fewer than 50 unread conversations, `ConnectApi.UreadConversationCount` returns the exact number of unread conversations and the `hasMore` property is `false`. If there are more than 50 unread conversations, `ConnectApi.UreadConversationCount` returns 50 unread conversations and the `hasMore` property is `true`.

#### Example


```apex
ConnectApi.UnreadConversationCount unread = ConnectApi.ChatterMessages.getUnreadCount();
```

### `getUnreadCount(communityId)`

Get the number of conversations that are marked unread in an Experience Cloud site.

#### API Version

30.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.UnreadConversationCount getUnreadCount(String communityId)`



#### Parameters

- _communityId_

    - : Type:String

      ID for an Experience Cloud site, `internal`, or `null`.

#### Return Value

Type: [`ConnectApi.​​UnreadConversationCount`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-unreadmessagecount.md)

If there are fewer than 50 unread conversations, `ConnectApi.UreadConversationCount` returns the exact number of unread conversations and the `hasMore` property is `false`. If there are more than 50 unread conversations, `ConnectApi.UreadConversationCount` returns 50 unread conversations and the `hasMore` property is `true`.

### `markConversationRead(conversationId, read)`

Mark a conversation as read or unread.

#### API Version

29.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ChatterConversationSummary markConversationRead(String conversationId, Boolean read)`



#### Parameters

- _conversationId_

    - : Type: String

      ID for the conversation.

- _read_

    - : Type: Boolean

      Specify whether the conversation is read (`true`) or not (`false`).

#### Return Value

Type: [`ConnectApi.​Chatter​ConversationSummary`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-chatterconversationsummary.md)

### `markConversationRead(communityId, conversationID, read)`

Mark a conversation as read or unread in an Experience Cloud site.

#### API Version

30.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ChatterConversationSummary markConversationRead(String communityId, String conversationID, Boolean read)`



#### Parameters

- _communityId_

    - : Type:String

      ID for an Experience Cloud site, `internal`, or `null`.

- _conversationId_

    - : Type: String

      ID for the conversation.

- _read_

    - : Type: Boolean

      Specify whether the conversation is read (`true`) or not (`false`).

#### Return Value

Type: [`ConnectApi.​Chatter​ConversationSummary`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-chatterconversationsummary.md)

### `replyToMessage(text, inReplyTo)`

Reply to a message.

#### API Version

29.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ChatterMessage replyToMessage(String text, String inReplyTo)`



#### Parameters

- _text_

    - : Type: String

      Text of the message. Can’t be empty or over 10,000 characters.

- _inReplyTo_

    - : Type: String

      ID of the message that is being responded to.

#### Return Value

Type: [`ConnectApi.​Chatter​Message`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-chattermessage.md)

### `replyToMessage(communityId, text, inReplyTo)`

Reply to a message in an Experience Cloud site.

#### API Version

30.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ChatterMessage replyToMessage(String communityId, String text, String inReplyTo)`



#### Parameters

- _communityId_

    - : Type:String

      ID for an Experience Cloud site, `internal`, or `null`.

- _text_

    - : Type: String

      Text of the message. Can’t be empty or over 10,000 characters.

- _inReplyTo_

    - : Type: String

      ID of the message that is being responded to.

#### Return Value

Type: [`ConnectApi.​Chatter​Message`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-chattermessage.md)

### `searchConversation(conversationId, q)`

Get a conversation that matches the search criteria.

#### API Version

29.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ChatterConversation searchConversation(String conversationId, String q)`



#### Parameters

- _conversationId_

    - : Type: String

      ID for the conversation.

- _q_

    - : Type: String

      Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

#### Return Value

Type: [`ConnectApi.​Chatter​Conversation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-chatterconversation.md)

### `searchConversation(conversationId, pageParam, pageSize, q)`

Get a conversation with a page of messages that match the search criteria.

#### API Version

29.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ChatterConversation searchConversation(String conversationId, String pageParam, Integer pageSize, String q)`



#### Parameters

- _conversationId_

    - : Type: String

      ID for the conversation.

- _pageParam_

    - : Type: String

      Specifies the page token to use to view a page of information. Page tokens are returned as part of the response class, such as `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

- _q_

    - : Type: String

      Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

#### Return Value

Type: [`ConnectApi.​Chatter​Conversation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-chatterconversation.md)

### `searchConversation(communityId, conversationId, q)`

Get a conversation with messages that match the search criteria in an Experience Cloud site.

#### API Version

30.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ChatterConversation searchConversation(String communityId, String conversationId, String q)`



#### Parameters

- _communityId_

    - : Type:String

      ID for an Experience Cloud site, `internal`, or `null`.

- _conversationId_

    - : Type: String

      ID for the conversation.

- _q_

    - : Type: String

      Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

#### Return Value

Type: [`ConnectApi.​Chatter​Conversation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-chatterconversation.md)

### `searchConversation(communityId, conversationId, pageParam, pageSize, q)`

Get a conversation with a page of messages that match the search criteria in an Experience Cloud site.

#### API Version

30.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ChatterConversation searchConversation(String communityId, String conversationId, String pageParam, Integer pageSize, String q)`



#### Parameters

- _communityId_

    - : Type:String

      ID for an Experience Cloud site, `internal`, or `null`.

- _conversationId_

    - : Type: String

      ID for the conversation.

- _pageParam_

    - : Type: String

      Specifies the page token to use to view a page of information. Page tokens are returned as part of the response class, such as `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

- _q_

    - : Type: String

      Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

#### Return Value

Type: [`ConnectApi.​Chatter​Conversation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-chatterconversation.md)

### `searchConversations(q)`

Get conversations in which member names and messages match the search criteria.

#### API Version

29.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ChatterConversationPage searchConversations(String q)`



#### Parameters

- _q_

    - : Type: String

      Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

#### Return Value

Type: [`ConnectApi.​Chatter​ConversationPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-chatterconversationpage.md)

### `searchConversations(pageParam, pageSize, q)`

Get a page of conversations in which member names and messages match the search criteria.

#### API Version

29.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ChatterConversationPage searchConversations(String pageParam, Integer pageSize, String q)`



#### Parameters

- _pageParam_

    - : Type: String

      Specifies the page token to use to view a page of information. Page tokens are returned as part of the response class, such as `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

- _q_

    - : Type: String

      Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

#### Return Value

Type: [`ConnectApi.​Chatter​ConversationPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-chatterconversationpage.md)

### `searchConversations(communityId, q)`

Get conversations in which member names and messages match the search criteria in an Experience Cloud site.

#### API Version

30.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ChatterConversationPage searchConversations(String communityId, String q)`



#### Parameters

- _communityId_

    - : Type:String

      ID for an Experience Cloud site, `internal`, or `null`.

- _q_

    - : Type: String

      Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

#### Return Value

Type: [`ConnectApi.​Chatter​ConversationPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-chatterconversationpage.md)

### `searchConversations(communityId, pageParam, pageSize, q)`

Get a page of conversations in which member names and messages match the search criteria in an Experience Cloud site.

#### API Version

30.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ChatterConversationPage searchConversations(String communityId, String pageParam, Integer pageSize, String q)`



#### Parameters

- _communityId_

    - : Type:String

      ID for an Experience Cloud site, `internal`, or `null`.

- _pageParam_

    - : Type: String

      Specifies the page token to use to view a page of information. Page tokens are returned as part of the response class, such as `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

- _q_

    - : Type: String

      Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

#### Return Value

Type: [`ConnectApi.​Chatter​ConversationPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-chatterconversationpage.md)

### `searchMessages(q)`

Get messages that match the search criteria.

#### API Version

29.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ChatterMessagePage searchMessages(String q)`



#### Parameters

- _q_

    - : Type: String

      Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

#### Return Value

Type: [`ConnectApi.​Chatter​MessagePage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-chattermessagepage.md)

### `searchMessages(pageParam, pageSize, q)`

Get a page of messages that match the search criteria.

#### API Version

29.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ChatterMessagePage searchMessages(String pageParam, Integer pageSize, String q)`



#### Parameters

- _pageParam_

    - : Type: String

      Specifies the page token to use to view a page of information. Page tokens are returned as part of the response class, such as `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

- _q_

    - : Type: String

      Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

#### Return Value

Type: [`ConnectApi.​Chatter​MessagePage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-chattermessagepage.md)

### `searchMessages(communityId, q)`

Get messages that match the search criteria in an Experience Cloud site.

#### API Version

30.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ChatterMessagePage searchMessages(String communityId, String q)`



#### Parameters

- _communityId_

    - : Type:String

      ID for an Experience Cloud site, `internal`, or `null`.

- _q_

    - : Type: String

      Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

#### Return Value

Type: [`ConnectApi.​Chatter​MessagePage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-chattermessagepage.md)

### `searchMessages(communityId, pageParam, pageSize, q)`

Get a page of messages that match the search criteria in an Experience Cloud site.

#### API Version

30.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ChatterMessagePage searchMessages(String communityId, String pageParam, Integer pageSize, String q)`



#### Parameters

- _communityId_

    - : Type:String

      ID for an Experience Cloud site, `internal`, or `null`.

- _pageParam_

    - : Type: String

      Specifies the page token to use to view a page of information. Page tokens are returned as part of the response class, such as `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

- _q_

    - : Type: String

      Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

#### Return Value

Type: [`ConnectApi.​Chatter​MessagePage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-chattermessagepage.md)

### `sendMessage(text, recipients)`

Send a message to a list of recipients.

#### API Version

29.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ChatterMessage sendMessage(String text, String recipients)`



#### Parameters

- _text_

    - : Type: String

      Text of the message. Can’t be empty or over 10,000 characters.

- _recipients_

    - : Type: String

      Up to nine comma-separated IDs of the users receiving the message.

#### Return Value

Type: [`ConnectApi.​Chatter​Message`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-chattermessage.md)

### `sendMessage(communityId, text, recipients)`

Send a message to a list of recipients in an Experience Cloud site.

#### API Version

30.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ChatterMessage sendMessage(String communityId, String text, String recipients)`



#### Parameters

- _communityId_

    - : Type:String

      ID for an Experience Cloud site, `internal`, or `null`.

- _text_

    - : Type: String

      Text of the message. Can’t be empty or over 10,000 characters.

- _recipients_

    - : Type: String

      Up to nine comma-separated IDs of users to receive the message.

#### Return Value

Type: [`ConnectApi.​Chatter​Message`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-chattermessage.md)

