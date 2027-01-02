---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7cd92d420ecd559cdb35dbe2a858697be68c278b40a922bf40a57c9d1a78b292
title: Mentions Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/classes/apex-connectapi-mentions-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-mentions-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0fdc343bc684e1a68a424b777fdb37f76da30a2aca05a140f244194a75ee3878
products:
  - Salesforce Platform
---

# Mentions Class

Access information about mentions. A mention is an “@” character followed by a user or group name. When a user or group is mentioned, they receive a notification.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## Mentions Methods

These methods are for `Mentions`. All methods are static.

All methods in this class require Chatter and are subject to the per user, per namespace, per hour rate limit.

-   **[getMentionCompletions(communityId, q, contextId)](#getmentioncompletionscommunityid-q-contextid)**  


    Get the first page of possible users and groups to mention in a feed item body or comment body.

-   **[getMentionCompletions(communityId, q, contextId, type, pageParam, pageSize)](#getmentioncompletionscommunityid-q-contextid-type-pageparam-pagesize)**  


    Get a page of possible mention proposals of the specified type.

-   **[getMentionValidations(communityId, parentId, recordIds, visibility)](#getmentionvalidationscommunityid-parentid-recordids-visibility)**  


    Get information about whether the mentions are valid for the context user.


### `getMentionCompletions(communityId, q, contextId)`

Get the first page of possible users and groups to mention in a feed item body or comment body.

#### API Version

29.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.MentionCompletionPage getMentionCompletions (String communityId, String q, String contextId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _q_

    - : Type: String

      A search term for matching user and group names. Searching for a group requires a minimum of 2 characters. Searching for a user doesn’t require a minimum number of characters. This parameter does not support wildcards.

- _contextId_

    - : Type: String

      A feed item ID (for a mention in a comment) or a feed subject ID (for a mention in a feed item) that narrows search results, with more useful results listed first. Use a group ID for groups that allow customers to ensure mention completion results include customers.

#### Return Value

Type: [`ConnectApi.​MentionCompletion​Page`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-mention-completion-page.md)

#### Usage

Call this method to generate a page of proposed mentions that a user can choose from when they enter characters after @ in a feed item body or a comment body.

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetMentionCompletions(communityId, q, contextId, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-mentions-static-methods.md#settestgetmentioncompletionscommunityid-q-contextid-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getMentionCompletions(communityId, q, contextId, type, pageParam, pageSize)`

Get a page of possible mention proposals of the specified type.

#### API Version

29.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.Mentions getMentionCompletions (String communityId, String q, String contextId, ConnectApi.MentionCompletionType type, Integer pageParam, Integer pageSize)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_q_**

Type: String

A search term for matching user and group names. Searching for a group requires a minimum of 2 characters. Searching for a user doesn’t require a minimum number of characters. This parameter does not support wildcards.

**_contextId_**

Type: String

A feed item ID (for a mention in a comment) or a feed subject ID (for a mention in a feed item) that narrows search results, with more useful results listed first. Use a group ID for groups that allow customers to ensure mention completion results include customers.

**_type_**

Type: [`ConnectApi.MentionCompletionType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapimentioncompletiontype)

Type of mention completion.

-   `All`—All mention completions, regardless of the type of record to which the mention refers.
-   `Group`—Mention completions for groups.
-   `User`—Mention completions for users.

**_pageParam_**

Type: Integer

Number of the page you want returned. Starts at 0. If you pass in `null` or 0, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

#### Return Value

Type: [`ConnectApi.​MentionCompletion​Page`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-mention-completion-page.md)

#### Usage

Call this method to generate a page of proposed mentions that a user can choose from when they enter characters after @ in a feed item body or a comment body.

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetMentionCompletions(communityId, q, contextId, type, pageParam, pageSize, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-mentions-static-methods.md#settestgetmentioncompletionscommunityid-q-contextid-type-pageparam-pagesize-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getMentionValidations(communityId, parentId, recordIds, visibility)`

Get information about whether the mentions are valid for the context user.

#### API Version

29.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.Mentions getMentionValidations(String communityId, String parentId, List<String> recordIds, ConnectApi.FeedItemVisibilityType visibility)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_parentId_**

Type: String

The feed item parent ID.

**_recordIds_**

Type: List\<String>

A comma-separated list of IDs to be mentioned. The maximum value is 25.

**_visibility_**

Type: [`ConnectApi.FeedItemVisibilityType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeditemvisibilitytype)

Type of users who can see a feed item.

-   `AllUsers`—Visibility is not limited to internal users.
-   `InternalUsers`—Visibility is limited to internal users.

#### Return Value

Type: [`ConnectApi.​​Mention​Validations`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-mentionvalidations.md)

#### Usage

Call this method to check whether the record IDs returned from a call to `ConnectApi.Mentions.getMentionCompletions` are valid for the context user. For example, the context users can’t mention private groups they don’t belong to. If such a group were included in the list of mention validations, the `ConnectApi.MentionValidations.hasErrors` property would be `true` and the group would have a `ConnectApi.MentionValidation.valdiationStatus` of `Disallowed`.

## Mentions Test Methods

These test methods are for `Mentions`. All methods are static.

For information about using these methods to test your `ConnectApi` code, see [Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html).

### `setTestGetMentionCompletions(communityId, q, contextId, result)`

Register a `ConnectApi.MentionCompletionPage` object to be returned when `getMentionCompletions(String, String, String)` is called in a test context.

#### API Version

29.0

#### Signature

`public static Void setTestGetMentionCompletions (String communityId, String q, String contextId, ConnectApi.MentionCompletionPage result)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _q_

    - : Type: String

      A search term for matching user and group names. Searching for a group requires a minimum of 2 characters. Searching for a user doesn’t require a minimum number of characters. This parameter does not support wildcards.

- _contextId_

    - : Type: String

      A feed item ID (for a mention in a comment) or a feed subject ID (for a mention in a feed item) that narrows search results, with more useful results listed first. Use a group ID for groups that allow customers to ensure mention completion results include customers.

- _result_

    - : Type: [`ConnectApi.​MentionCompletion​Page`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-mention-completion-page.md)

      A `ConnectApi.MentionCompletionPage` object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getMentionCompletions(communityId, q, contextId)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-mentions-static-methods.md#getmentioncompletionscommunityid-q-contextid)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetMentionCompletions(communityId, q, contextId, type, pageParam, pageSize, result)`

Register a `ConnectApi.MentionCompletionPage` object to be returned when `getMentionCompletions(String, String, String, ConnectApi.MentionCompletionType, Integer, Integer)` is called in a test context.

#### API Version

29.0

#### Signature

`public static Void setTestGetMentionCompletions (String communityId, String q, String contextId, ConnectApi.MentionCompletionType type, Integer pageParam, Integer pageSize, ConnectApi.MentionCompletionPage result)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_q_**

Type: String

A search term for matching user and group names. Searching for a group requires a minimum of 2 characters. Searching for a user doesn’t require a minimum number of characters. This parameter does not support wildcards.

**_contextId_**

Type: String

A feed item ID (for a mention in a comment) or a feed subject ID (for a mention in a feed item) that narrows search results, with more useful results listed first. Use a group ID for groups that allow customers to ensure mention completion results include customers.

**_type_**

Type: [`ConnectApi.MentionCompletionType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapimentioncompletiontype)

Type of mention completion.

-   `All`—All mention completions, regardless of the type of record to which the mention refers.
-   `Group`—Mention completions for groups.
-   `User`—Mention completions for users.

**_pageParam_**

Type: Integer

Number of the page you want returned. Starts at 0. If you pass in `null` or 0, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_result_**

Type: [`ConnectApi.​MentionCompletion​Page`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-mention-completion-page.md)

A `ConnectApi.MentionCompletionPage` object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getMentionCompletions(communityId, q, contextId, type, pageParam, pageSize)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-mentions-static-methods.md#getmentioncompletionscommunityid-q-contextid-type-pageparam-pagesize)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

