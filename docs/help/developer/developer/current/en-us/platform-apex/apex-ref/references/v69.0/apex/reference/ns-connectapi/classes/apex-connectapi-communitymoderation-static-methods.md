---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 85fc0ebc8e3af9b27484ed6936dfaf1fd11cc90c8e2b6abd5387ab8b274e209f
title: CommunityModeration Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/classes/apex-connectapi-communitymoderation-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-communitymoderation-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ca001834f5dcc13faadbc0d2ac04e6d950464f3f5950b1414b89124c48fd150d
products:
  - Salesforce Platform
---

# CommunityModeration Class

Get information about flagged feed items and comments in an Experience Cloud site. Add and remove flags from comments and feed items.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## CommunityModeration Methods

These methods are for `CommunityModeration`. All methods are static.

All methods in this class require Chatter and are subject to the per user, per namespace, per hour rate limit.

-   **[addFlagToComment(communityId, commentId)](#addflagtocommentcommunityid-commentid)**  


    Add a moderation flag to a comment.

-   **[addFlagToComment(communityId, commentId, visibility)](#addflagtocommentcommunityid-commentid-visibility)**  


    Add a moderation flag of the specified visibility to a comment.

-   **[addFlagToComment(communityId, commentId, type)](#addflagtocommentcommunityid-commentid-type)**  


    Add a moderation flag of the specified type to a comment.

-   **[addFlagToComment(communityId, commentId, note)](#addflagtocommentcommunityid-commentid-note)**  


    Add a moderation flag with a note to a comment.

-   **[addFlagToComment(communityId, commentId, type, note)](#addflagtocommentcommunityid-commentid-type-note)**  


    Add a moderation flag of the specified type with a note to a comment.

-   **[addFlagToComment(communityId, commentId, type, visibility)](#addflagtocommentcommunityid-commentid-type-visibility)**  


    Add a moderation flag of the specified type and visibility to a comment.

-   **[addFlagToComment(communityId, commentId, visibility, note)](#addflagtocommentcommunityid-commentid-visibility-note)**  


    Add a moderation flag of the specified visibility with a note to a comment.

-   **[addFlagToComment(communityId, commentId, type, visibility, note)](#addflagtocommentcommunityid-commentid-type-visibility-note)**  


    Add a moderation flag of the specified type and visibility with a note to a comment.

-   **[addFlagToFeedElement(communityId, feedElementId)](#addflagtofeedelementcommunityid-feedelementid)**  


    Add a moderation flag to a feed element.

-   **[addFlagToFeedElement(communityId, feedElementId, visibility)](#addflagtofeedelementcommunityid-feedelementid-visibility)**  


    Add a moderation flag of the specified visibility to a feed element.

-   **[addFlagToFeedElement(communityId, feedElementId, type)](#addflagtofeedelementcommunityid-feedelementid-type)**  


    Add a moderation flag of the specified type to a feed element.

-   **[addFlagToFeedElement(communityId, feedElementId, note)](#addflagtofeedelementcommunityid-feedelementid-note)**  


    Add a moderation flag with a note to a feed element.

-   **[addFlagToFeedElement(communityId, feedElementId, type, note)](#addflagtofeedelementcommunityid-feedelementid-type-note)**  


    Add a moderation flag of the specified type with a note to a feed element.

-   **[addFlagToFeedElement(communityId, feedElementId, type, visibility)](#addflagtofeedelementcommunityid-feedelementid-type-visibility)**  


    Add a moderation flag of the specified type and visibility to a feed element.

-   **[addFlagToFeedElement(communityId, feedElementId, visibility, note)](#addflagtofeedelementcommunityid-feedelementid-visibility-note)**  


    Add a moderation flag of the specified visibility with a note to a feed element.

-   **[addFlagToFeedElement(communityId, feedElementId, type, visibility, note)](#addflagtofeedelementcommunityid-feedelementid-type-visibility-note)**  


    Add a moderation flag of the specified type and visibility with a note to a feed element.

-   **[getFlagsOnComment(communityId, commentId)](#getflagsoncommentcommunityid-commentid)**  


    Get the moderation flags on a comment.

-   **[getFlagsOnComment(communityId, commentId, visibility)](#getflagsoncommentcommunityid-commentid-visibility)**  


    Get the moderation flags with specified visibility on a comment.

-   **[getFlagsOnComment(communityId, commentId, pageSize, pageParam)](#getflagsoncommentcommunityid-commentid-pagesize-pageparam)**  


    Get a page of moderation flags on a comment.

-   **[getFlagsOnComment(communityId, commentId, visibility, pageSize, pageParam)](#getflagsoncommentcommunityid-commentid-visibility-pagesize-pageparam)**  


    Get a page of moderation flags with specified visibility on a comment.

-   **[getFlagsOnFeedElement(communityId, feedElementId)](#getflagsonfeedelementcommunityid-feedelementid)**  


    Get the moderation flags on a feed element.

-   **[getFlagsOnFeedElement(communityId, feedElementId, visibility)](#getflagsonfeedelementcommunityid-feedelementid-visibility)**  


    Get the moderation flags with specified visibility on a feed element.

-   **[getFlagsOnFeedElement(communityId, feedElementId, pageParam, pageSize)](#getflagsonfeedelementcommunityid-feedelementid-pageparam-pagesize)**  


    Get a page of moderation flags on a feed element.

-   **[getFlagsOnFeedElement(communityId, feedElementId, visibility, pageSize, pageParam)](#getflagsonfeedelementcommunityid-feedelementid-visibility-pagesize-pageparam)**  


    Get a page of moderation flags with specified visibility on a feed element.

-   **[removeFlagFromComment(communityId, commentId, userId)](#removeflagfromcommentcommunityid-commentid-userid)**  


    Remove a moderation flag from a comment.

-   **[removeFlagFromFeedElement(communityId, feedElementId, userId)](#removeflagfromfeedelementcommunityid-feedelementid-userid)**  


    Remove a moderation flag from a feed element.


### `addFlagToComment(communityId, commentId)`

Add a moderation flag to a comment.

#### API Version

29.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ModerationFlags addFlagToComment(String communityId, String commentId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _commentId_

    - : Type: String

      ID for a comment.

#### Return Value

Type: [`ConnectApi.​ModerationFlags`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-moderationflags.md)

#### Usage

To add a flag to a comment, Allow members to flag content must be selected for an Experience Cloud site.

### `addFlagToComment(communityId, commentId, visibility)`

Add a moderation flag of the specified visibility to a comment.

#### API Version

30.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ModerationFlags addFlagToComment(String communityId, String commentId, ConnectApi.CommunityFlagVisibility visibility)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_commentId_**

Type: String

ID for a comment.

**_visibility_**

Type: [`ConnectApi.​CommunityFlag​Visibility`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicommunityflagvisibility)

Visibility behavior of a flag for various user types.

-   `ModeratorsOnly`—The flag is visible only to users with moderation permissions on the flagged element or item.
-   `SelfAndModerators`—The flag is visible to the creator of the flag and to users with moderation permissions on the flagged element or item.

#### Return Value

Type: [`ConnectApi.​ModerationFlags`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-moderationflags.md)

#### Usage

To add a flag to a comment, Allow members to flag content must be selected for an Experience Cloud site.

### `addFlagToComment(communityId, commentId, type)`

Add a moderation flag of the specified type to a comment.

#### API Version

38.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ModerationFlags addFlagToComment(String communityId, String commentId, ConnectApi.CommunityFlagType type)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_commentId_**

Type: String

ID for a comment.

**_type_**

Type: [`ConnectApi.CommunityFlagType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicommunityflagtype)

Type of moderation flag.

-   `FlagAsInappropriate`—Flag for inappropriate content.
-   `FlagAsSpam`—Flag for spam.

If a type isn’t specified, it defaults to `FlagAsInappropriate`.

#### Return Value

Type: [`ConnectApi.​ModerationFlags`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-moderationflags.md)

#### Usage

To add a flag to a comment, Allow members to flag content must be selected for an Experience Cloud site.

### `addFlagToComment(communityId, commentId, note)`

Add a moderation flag with a note to a comment.

#### API Version

38.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ModerationFlags addFlagToComment(String communityId, String commentId, String note)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _commentId_

    - : Type: String

      ID for a comment.

- _note_

    - : Type: String

      A note of up to 4,000 characters about the flag.

#### Return Value

Type: [`ConnectApi.​ModerationFlags`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-moderationflags.md)

#### Usage

To add a flag to a comment, Allow members to flag content must be selected for an Experience Cloud site.

### `addFlagToComment(communityId, commentId, type, note)`

Add a moderation flag of the specified type with a note to a comment.

#### API Version

38.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ModerationFlags addFlagToComment(String communityId, String commentId, ConnectApi.CommunityFlagType type, String note)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_commentId_**

Type: String

ID for a comment.

**_type_**

Type: [`ConnectApi.CommunityFlagType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicommunityflagtype)

Type of moderation flag.

-   `FlagAsInappropriate`—Flag for inappropriate content.
-   `FlagAsSpam`—Flag for spam.

If a type isn’t specified, it defaults to `FlagAsInappropriate`.

**_note_**

Type: String

A note of up to 4,000 characters about the flag.

#### Return Value

Type: [`ConnectApi.​ModerationFlags`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-moderationflags.md)

#### Usage

To add a flag to a comment, Allow members to flag content must be selected for an Experience Cloud site.

### `addFlagToComment(communityId, commentId, type, visibility)`

Add a moderation flag of the specified type and visibility to a comment.

#### API Version

38.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ModerationFlags addFlagToComment(String communityId, String commentId, ConnectApi.CommunityFlagType type, ConnectApi.CommunityFlagVisibility visibility)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_commentId_**

Type: String

ID for a comment.

**_type_**

Type: [`ConnectApi.CommunityFlagType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicommunityflagtype)

Type of moderation flag.

-   `FlagAsInappropriate`—Flag for inappropriate content.
-   `FlagAsSpam`—Flag for spam.

If a type isn’t specified, it defaults to `FlagAsInappropriate`.

**_visibility_**

Type: [`ConnectApi.​CommunityFlag​Visibility`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicommunityflagvisibility)

Visibility behavior of a flag for various user types.

-   `ModeratorsOnly`—The flag is visible only to users with moderation permissions on the flagged element or item.
-   `SelfAndModerators`—The flag is visible to the creator of the flag and to users with moderation permissions on the flagged element or item.

#### Return Value

Type: [`ConnectApi.​ModerationFlags`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-moderationflags.md)

#### Usage

To add a flag to a comment, Allow members to flag content must be selected for an Experience Cloud site.

### `addFlagToComment(communityId, commentId, visibility, note)`

Add a moderation flag of the specified visibility with a note to a comment.

#### API Version

38.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ModerationFlags addFlagToComment(String communityId, String commentId, ConnectApi.CommunityFlagVisibility visibility, String note)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_commentId_**

Type: String

ID for a comment.

**_visibility_**

Type: [`ConnectApi.​CommunityFlag​Visibility`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicommunityflagvisibility)

Visibility behavior of a flag for various user types.

-   `ModeratorsOnly`—The flag is visible only to users with moderation permissions on the flagged element or item.
-   `SelfAndModerators`—The flag is visible to the creator of the flag and to users with moderation permissions on the flagged element or item.

**_note_**

Type: String

A note of up to 4,000 characters about the flag.

#### Return Value

Type: [`ConnectApi.​ModerationFlags`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-moderationflags.md)

#### Usage

To add a flag to a comment, Allow members to flag content must be selected for an Experience Cloud site.

### `addFlagToComment(communityId, commentId, type, visibility, note)`

Add a moderation flag of the specified type and visibility with a note to a comment.

#### API Version

38.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ModerationFlags addFlagToComment(String communityId, String commentId, ConnectApi.CommunityFlagType type, ConnectApi.CommunityFlagVisibility visibility, String note)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_commentId_**

Type: String

ID for a comment.

**_type_**

Type: [`ConnectApi.CommunityFlagType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicommunityflagtype)

Type of moderation flag.

-   `FlagAsInappropriate`—Flag for inappropriate content.
-   `FlagAsSpam`—Flag for spam.

If a type isn’t specified, it defaults to `FlagAsInappropriate`.

**_visibility_**

Type: [`ConnectApi.​CommunityFlag​Visibility`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicommunityflagvisibility)

Visibility behavior of a flag for various user types.

-   `ModeratorsOnly`—The flag is visible only to users with moderation permissions on the flagged element or item.
-   `SelfAndModerators`—The flag is visible to the creator of the flag and to users with moderation permissions on the flagged element or item.

**_note_**

Type: String

A note of up to 4,000 characters about the flag.

#### Return Value

Type: [`ConnectApi.​ModerationFlags`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-moderationflags.md)

#### Usage

To add a flag to a comment, Allow members to flag content must be selected for an Experience Cloud site.

### `addFlagToFeedElement(communityId, feedElementId)`

Add a moderation flag to a feed element.

#### API Version

31.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ModerationCapability addFlagToFeedElement(String communityId, String feedElementId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedElementId_

    - : Type: String

      ID of the feed element.

#### Return Value

Type: [`ConnectApi.ModerationCapability`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-moderation-capability.md#connectapimoderationcapability)

If the feed element doesn’t support this capability, the return value is [`ConnectApi.NotFoundException`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-exceptions.md#connectapi-exceptions).

#### Usage

To add a flag to a feed element, Allow members to flag content must be selected for an Experience Cloud site.

### `addFlagToFeedElement(communityId, feedElementId, visibility)`

Add a moderation flag of the specified visibility to a feed element.

#### API Version

31.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ModerationCapability addFlagToFeedElement(String communityId, String feedElementId, ConnectApi.CommunityFlagVisibility visibility)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedElementId_**

Type: String

ID of the feed element.

**_visibility_**

Type: [`ConnectApi.CommunityFlagVisibility`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicommunityflagtype)

Visibility behavior of a flag for various user types. One of these values:

-   `ModeratorsOnly`—The flag is visible only to users with moderation permissions on the flagged element or item.
-   `SelfAndModerators`—The flag is visible to the creator of the flag and to users with moderation permissions on the flagged element or item.

#### Return Value

Type: [`ConnectApi.ModerationCapability`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-moderation-capability.md#connectapimoderationcapability)

If the feed element doesn’t support this capability, the return value is [`ConnectApi.NotFoundException`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-exceptions.md#connectapi-exceptions).

#### Usage

To add a flag to a feed element, Allow members to flag content must be selected for an Experience Cloud site.

### `addFlagToFeedElement(communityId, feedElementId, type)`

Add a moderation flag of the specified type to a feed element.

#### API Version

38.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ModerationCapability addFlagToFeedElement(String communityId, String feedElementId, ConnectApi.CommunityFlagType type)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedElementId_**

Type: String

ID of the feed element.

**_type_**

Type: [`ConnectApi.CommunityFlagType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicommunityflagtype)

Type of moderation flag.

-   `FlagAsInappropriate`—Flag for inappropriate content.
-   `FlagAsSpam`—Flag for spam.

If a type isn’t specified, it defaults to `FlagAsInappropriate`.

#### Return Value

Type: [`ConnectApi.ModerationCapability`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-moderation-capability.md#connectapimoderationcapability)

#### Usage

To add a flag to a feed element, Allow members to flag content must be selected for an Experience Cloud site.

### `addFlagToFeedElement(communityId, feedElementId, note)`

Add a moderation flag with a note to a feed element.

#### API Version

38.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ModerationCapability addFlagToFeedElement(String communityId, String feedElementId, String note)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedElementId_

    - : Type: String

      ID of the feed element.

- _note_

    - : Type: String

      A note of up to 4,000 characters about the flag.

#### Return Value

Type: [`ConnectApi.ModerationCapability`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-moderation-capability.md#connectapimoderationcapability)

#### Usage

To add a flag to a feed element, Allow members to flag content must be selected for an Experience Cloud site.

### `addFlagToFeedElement(communityId, feedElementId, type, note)`

Add a moderation flag of the specified type with a note to a feed element.

#### API Version

38.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ModerationCapability addFlagToFeedElement(String communityId, String feedElementId, ConnectApi.CommunityFlagType type, String note)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedElementId_**

Type: String

ID of the feed element.

**_type_**

Type: [`ConnectApi.CommunityFlagType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicommunityflagtype)

Type of moderation flag.

-   `FlagAsInappropriate`—Flag for inappropriate content.
-   `FlagAsSpam`—Flag for spam.

If a type isn’t specified, it defaults to `FlagAsInappropriate`.

**_note_**

Type: String

A note of up to 4,000 characters about the flag.

#### Return Value

Type: [`ConnectApi.ModerationCapability`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-moderation-capability.md#connectapimoderationcapability)

#### Usage

To add a flag to a feed element, Allow members to flag content must be selected for an Experience Cloud site.

### `addFlagToFeedElement(communityId, feedElementId, type, visibility)`

Add a moderation flag of the specified type and visibility to a feed element.

#### API Version

38.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ModerationCapability addFlagToFeedElement(String communityId, String feedElementId, ConnectApi.CommunityFlagType type, ConnectApi.CommunityFlagVisibility visibility)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedElementId_**

Type: String

ID of the feed element.

**_type_**

Type: [`ConnectApi.CommunityFlagType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicommunityflagtype)

Type of moderation flag.

-   `FlagAsInappropriate`—Flag for inappropriate content.
-   `FlagAsSpam`—Flag for spam.

If a type isn’t specified, it defaults to `FlagAsInappropriate`.

**_visibility_**

Type: [`ConnectApi.CommunityFlagVisibility`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicommunityflagtype)

Visibility behavior of a flag for various user types. One of these values:

-   `ModeratorsOnly`—The flag is visible only to users with moderation permissions on the flagged element or item.
-   `SelfAndModerators`—The flag is visible to the creator of the flag and to users with moderation permissions on the flagged element or item.

#### Return Value

Type: [`ConnectApi.ModerationCapability`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-moderation-capability.md#connectapimoderationcapability)

#### Usage

To add a flag to a feed element, Allow members to flag content must be selected for an Experience Cloud site.

### `addFlagToFeedElement(communityId, feedElementId, visibility, note)`

Add a moderation flag of the specified visibility with a note to a feed element.

#### API Version

38.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ModerationCapability addFlagToFeedElement(String communityId, String feedElementId, ConnectApi.CommunityFlagVisibility visibility, String note)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedElementId_**

Type: String

ID of the feed element.

**_visibility_**

Type: [`ConnectApi.CommunityFlagVisibility`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicommunityflagtype)

Visibility behavior of a flag for various user types. One of these values:

-   `ModeratorsOnly`—The flag is visible only to users with moderation permissions on the flagged element or item.
-   `SelfAndModerators`—The flag is visible to the creator of the flag and to users with moderation permissions on the flagged element or item.

**_note_**

Type: String

A note of up to 4,000 characters about the flag.

#### Return Value

Type: [`ConnectApi.ModerationCapability`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-moderation-capability.md#connectapimoderationcapability)

#### Usage

To add a flag to a feed element, Allow members to flag content must be selected for an Experience Cloud site.

### `addFlagToFeedElement(communityId, feedElementId, type, visibility, note)`

Add a moderation flag of the specified type and visibility with a note to a feed element.

#### API Version

38.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ModerationCapability addFlagToFeedElement(String communityId, String feedElementId, ConnectApi.CommunityFlagType type, ConnectApi.CommunityFlagVisibility visibility, String note)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedElementId_**

Type: String

ID of the feed element.

**_type_**

Type: [`ConnectApi.CommunityFlagType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicommunityflagtype)

Type of moderation flag.

-   `FlagAsInappropriate`—Flag for inappropriate content.
-   `FlagAsSpam`—Flag for spam.

If a type isn’t specified, it defaults to `FlagAsInappropriate`.

**_visibility_**

Type: [`ConnectApi.CommunityFlagVisibility`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicommunityflagtype)

Visibility behavior of a flag for various user types. One of these values:

-   `ModeratorsOnly`—The flag is visible only to users with moderation permissions on the flagged element or item.
-   `SelfAndModerators`—The flag is visible to the creator of the flag and to users with moderation permissions on the flagged element or item.

**_note_**

Type: String

A note of up to 4,000 characters about the flag.

#### Return Value

Type: [`ConnectApi.ModerationCapability`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-moderation-capability.md#connectapimoderationcapability)

#### Usage

To add a flag to a feed element, Allow members to flag content must be selected for an Experience Cloud site.

### `getFlagsOnComment(communityId, commentId)`

Get the moderation flags on a comment.

#### API Version

29.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ModerationFlags getFlagsOnComment(String communityId, String commentId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _commentId_

    - : Type: String

      ID for a comment.

#### Return Value

Type: [`ConnectApi.​ModerationFlags`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-moderationflags.md)

#### Usage

To get moderation flags, the context user must have the Moderate Experiences Feeds permission.

### `getFlagsOnComment(communityId, commentId, visibility)`

Get the moderation flags with specified visibility on a comment.

#### API Version

30.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ModerationFlags getFlagsOnComment(String communityId, String commentId, ConnectApi.CommunityFlagVisibility visibility)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_commentId_**

Type: String

ID for a comment.

**_visibility_**

Type: [`ConnectApi.​CommunityFlag​Visibility`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicommunityflagvisibility)

Visibility behavior of a flag for various user types.

-   `ModeratorsOnly`—The flag is visible only to users with moderation permissions on the flagged element or item.
-   `SelfAndModerators`—The flag is visible to the creator of the flag and to users with moderation permissions on the flagged element or item.

#### Return Value

Type: [`ConnectApi.​ModerationFlags`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-moderationflags.md)

#### Usage

To get moderation flags, the context user must have the Moderate Experiences Feeds permission.

### `getFlagsOnComment(communityId, commentId, pageSize, pageParam)`

Get a page of moderation flags on a comment.

#### API Version

40.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ModerationFlags getFlagsOnComment(String communityId, String commentId, Integer pageSize, String pageParam)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _commentId_

    - : Type: String

      ID for a comment.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 100. The default size is 0.

- _pageParam_

    - : Type: String

      Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

#### Return Value

Type: [`ConnectApi.​ModerationFlags`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-moderationflags.md)

#### Usage

To get moderation flags, the context user must have the Moderate Experiences Feeds permission.

### `getFlagsOnComment(communityId, commentId, visibility, pageSize, pageParam)`

Get a page of moderation flags with specified visibility on a comment.

#### API Version

40.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ModerationFlags getFlagsOnComment(String communityId, String commentId, ConnectApi.CommunityFlagVisibility visibility, Integer pageSize, String pageParam)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_commentId_**

Type: String

ID for a comment.

**_visibility_**

Type: [`ConnectApi.​CommunityFlag​Visibility`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicommunityflagvisibility)

Visibility behavior of a flag for various user types.

-   `ModeratorsOnly`—The flag is visible only to users with moderation permissions on the flagged element or item.
-   `SelfAndModerators`—The flag is visible to the creator of the flag and to users with moderation permissions on the flagged element or item.

**_pageSize_**

Type: Integer

Specifies the number of items per page. Valid values are from 1 through 100. The default size is 0.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

#### Return Value

Type: [`ConnectApi.​ModerationFlags`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-moderationflags.md)

#### Usage

To get moderation flags, the context user must have the Moderate Experiences Feeds permission.

### `getFlagsOnFeedElement(communityId, feedElementId)`

Get the moderation flags on a feed element.

#### API Version

31.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ModerationCapability getFlagsOnFeedElement(String communityId, String feedElementId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedElementId_

    - : Type: String

      ID of the feed element.

#### Return Value

Type: [`ConnectApi.ModerationCapability`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-moderation-capability.md)

If the feed element doesn’t support this capability, the return value is [`ConnectApi.NotFoundException`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-exceptions.md#connectapi-exceptions).

#### Usage

To get moderation flags, the context user must have the Moderate Experiences Feeds permission.

### `getFlagsOnFeedElement(communityId, feedElementId, visibility)`

Get the moderation flags with specified visibility on a feed element.

#### API Version

31.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ModerationCapability getFlagsOnFeedElement(String communityId, String feedElementId, ConnectApi.CommunityFlagVisibility visibility)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedElementId_**

Type: String

ID of the feed element.

**_visibility_**

Type: [`ConnectApi.CommunityFlagVisibility`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicommunityflagvisibility)

Visibility behavior of a flag for various user types. One of these values:

-   `ModeratorsOnly`—The flag is visible only to users with moderation permissions on the flagged element or item.
-   `SelfAndModerators`—The flag is visible to the creator of the flag and to users with moderation permissions on the flagged element or item.

#### Return Value

Type: [`ConnectApi.ModerationCapability`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-moderation-capability.md)

If the feed element doesn’t support this capability, the return value is [`ConnectApi.NotFoundException`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-exceptions.md#connectapi-exceptions).

#### Usage

To get moderation flags, the context user must have the Moderate Experiences Feeds permission.

### `getFlagsOnFeedElement(communityId, feedElementId, pageParam, pageSize)`

Get a page of moderation flags on a feed element.

#### API Version

40.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ModerationCapability getFlagsOnFeedElement(String communityId, String feedElementId, String pageParam, Integer pageSize)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedElementId_

    - : Type: String

      ID of the feed element.

- _pageParam_

    - : Type: String

      Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 100. The default size is 0.

#### Return Value

Type: [`ConnectApi.ModerationCapability`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-moderation-capability.md)

If the feed element doesn’t support this capability, the return value is [`ConnectApi.NotFoundException`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-exceptions.md#connectapi-exceptions).

#### Usage

To get moderation flags, the context user must have the Moderate Experiences Feeds permission.

### `getFlagsOnFeedElement(communityId, feedElementId, visibility, pageSize, pageParam)`

Get a page of moderation flags with specified visibility on a feed element.

#### API Version

40.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ModerationCapability getFlagsOnFeedElement(String communityId, String feedElementId, ConnectApi.CommunityFlagVisibility visibility, Integer pageSize, String pageParam)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedElementId_**

Type: String

ID of the feed element.

**_visibility_**

Type: [`ConnectApi.CommunityFlagVisibility`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicommunityflagvisibility)

Visibility behavior of a flag for various user types.

-   `ModeratorsOnly`—The flag is visible only to users with moderation permissions on the flagged element or item.
-   `SelfAndModerators`—The flag is visible to the creator of the flag and to users with moderation permissions on the flagged element or item.

**_pageSize_**

Type: Integer

Specifies the number of items per page. Valid values are from 1 through 100. The default size is 0.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

#### Return Value

Type: [`ConnectApi.ModerationCapability`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-moderation-capability.md)

If the feed element doesn’t support this capability, the return value is [`ConnectApi.NotFoundException`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-exceptions.md#connectapi-exceptions).

#### Usage

To get moderation flags, the context user must have the Moderate Experiences Feeds permission.

### `removeFlagFromComment(communityId, commentId, userId)`

Remove a moderation flag from a comment.

#### API Version

29.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ModerationFlags removeFlagFromComment(String communityId, String commentId, String userId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _commentId_

    - : Type: String

      ID for a comment.

- _userId_

    - : Type: String

      ID of the context user for whom the flag is removed. Specify `null` to remove the flag for all users.

#### Return Value

Type: Void

#### Usage

To remove a moderation flag, the context user must have added the flag or must have the Moderate Experiences Feeds permission.

### `removeFlagFromFeedElement(communityId, feedElementId, userId)`

Remove a moderation flag from a feed element.

#### API Version

31.0

#### Requires Chatter

Yes

#### Signature

`public static void removeFlagFromFeedElement(String communityId, String feedElementId, String userId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedElementId_

    - : Type: String

      ID of the feed element.

- _userId_

    - : Type: String

      ID of the context user for whom the flag is removed. Specify `null` to remove the flag for all users.

#### Return Value

Type: [`ConnectApi.ModerationCapability`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-moderation-capability.md)

If the feed element doesn’t support this capability, the return value is [`ConnectApi.NotFoundException`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-exceptions.md#connectapi-exceptions).

#### Usage

To remove a moderation flag, the context user must have added the flag or must have the Moderate Experiences Feeds permission.

## Retired CommunityModeration Methods

These methods for `CommunityModeration` are retired.

-   **[addFlagToFeedItem(communityId, feedItemId)](#addflagtofeeditemcommunityid-feeditemid)**  


    Add a moderation flag to a feed item.

-   **[addFlagToFeedItem(communityId, feedItemId, visibility)](#addflagtofeeditemcommunityid-feeditemid-visibility)**  


    Add a moderation flag with specified visibility to a feed item.

-   **[getFlagsOnFeedItem(communityId, feedItemId)](#getflagsonfeeditemcommunityid-feeditemid)**  


    Get the moderation flags on a feed item.

-   **[getFlagsOnFeedItem(communityId, feedItemId, visibility)](#getflagsonfeeditemcommunityid-feeditemid-visibility)**  


    Get the moderation flags with specified visibility on a feed item.

-   **[removeFlagsOnFeedItem(communityId, feedItemId, userId)](#removeflagsonfeeditemcommunityid-feeditemid-userid)**  


    Remove a moderation flag from a feed item.


### `addFlagToFeedItem(communityId, feedItemId)`

Add a moderation flag to a feed item.

#### API Version

29.0–31.0

**important:** In version 32.0 and later, use [addFlagToFeedElement(communityId, feedElementId)](#addflagtofeedelementcommunityid-feedelementid).

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ModerationFlags addFlagToFeedItem(String communityId, String feedItemId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedItemId_

    - : Type: String

      ID for a feed item.

#### Return Value

Type: [`ConnectApi.​ModerationFlags`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-moderationflags.md)

#### Usage

To add a flag to a feed item, Allow members to flag content must be selected for an Experience Cloud site.

### `addFlagToFeedItem(communityId, feedItemId, visibility)`

Add a moderation flag with specified visibility to a feed item.

#### API Version

30.0–31.0

**important:** In version 32.0 and later, use [addFlagToFeedElement(communityId, feedElementId, visibility)](#addflagtofeedelementcommunityid-feedelementid-visibility).

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ModerationFlags addFlagToFeedItem(String communityId, String feedItemId, ConnectApi.CommunityFlagVisibility visibility)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedItemId_**

Type: String

ID for a feed item.

**_visibility_**

Type: [`ConnectApi.​CommunityFlag​Visibility`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicommunityflagvisibility)

Visibility behavior of a flag for various user types.

-   `ModeratorsOnly`—The flag is visible only to users with moderation permissions on the flagged element or item.
-   `SelfAndModerators`—The flag is visible to the creator of the flag and to users with moderation permissions on the flagged element or item.

#### Return Value

Type: [`ConnectApi.​ModerationFlags`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-moderationflags.md)

#### Usage

To add a flag to a feed item, Allow members to flag content must be selected for an Experience Cloud site.

### `getFlagsOnFeedItem(communityId, feedItemId)`

Get the moderation flags on a feed item.

#### API Version

29.0–31.0

**important:** In version 32.0 and later, use [getFlagsOnFeedElement(communityId, feedElementId)](#getflagsonfeedelementcommunityid-feedelementid).

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ModerationFlags getFlagsOnFeedItem(String communityId, String feedItemId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedItemId_

    - : Type: String

      ID for a feed item.

#### Return Value

Type: [`ConnectApi.ModerationFlags`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-moderationflags.md)

#### Usage

To get moderation flags, the context user must have the Moderate Experiences Feeds permission.

### `getFlagsOnFeedItem(communityId, feedItemId, visibility)`

Get the moderation flags with specified visibility on a feed item.

#### API Version

30.0–31.0

**important:** In version 32.0 and later, use [getFlagsOnFeedElement(communityId, feedElementId, visibility)](#getflagsonfeedelementcommunityid-feedelementid-visibility).

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ModerationFlags getFlagsOnFeedItem(String communityId, String feedItemId, ConnectApi.CommunityFlagVisibility visibility)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedItemId_**

Type: String

ID for a feed item.

**_visibility_**

Type: [`ConnectApi.CommunityFlagVisibility`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicommunityflagvisibility)

Visibility behavior of a flag for various user types. Values are:

-   `ModeratorsOnly`—The flag is visible only to users with moderation permissions on the flagged element or item.
-   `SelfAndModerators`—The flag is visible to the creator of the flag and to users with moderation permissions on the flagged element or item.

#### Return Value

Type: [`ConnectApi.ModerationFlags`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-moderationflags.md)

#### Usage

To get moderation flags, the context user must have the Moderate Experiences Feeds permission.

### `removeFlagsOnFeedItem(communityId, feedItemId, userId)`

Remove a moderation flag from a feed item.

#### API Version

29.0–31.0

**important:** In version 32.0 and later, use [removeFlagFromFeedElement(communityId, feedElementId, userId)](#removeflagfromfeedelementcommunityid-feedelementid-userid).

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ModerationFlags removeFlagsOnFeedItem(String communityId, String feedItemId, String userId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedItemId_

    - : Type: String

      ID for a feed item.

- _userId_

    - : Type: String

      ID of the context user for whom the flag is removed. Specify `null` to remove the flag for all users.

#### Return Value

Type: Void

#### Usage

To remove a moderation flag, the context user must have added the flag or must have the Moderate Experiences Feeds permission.

