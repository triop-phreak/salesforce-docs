---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6da356385b4d2bcc1db46d83855d0ec07d2bf103ca54b0bfa6c8855e06c0083c
title: NetworkMember
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-networkmember.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-networkmember.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1b671c5bb0b4075ef8540de5bf90460bf1d02f07bdb82ae8c4e0bfa5c310a50a
products:
  - Salesforce Platform
---
# NetworkMember

Represents a member of an Experience Cloud site. Members can be either users in your company or external users with portal profiles.

## Version

Introduced in API version 26.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`, `update()`

## Special Access Rules
- This object is available only when your org has digital experiences enabled.

## Fields

### DefaultGroupNotificationFrequency

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Required. The default frequency for sending the member’s group email notifications when the member joins groups in the Experience Cloud site. The default value is `W`. In sites, the `Email on every post` option is disabled once more than 10,000 members choose this setting for the group. All members who had this option selected are automatically switched to `Daily digests`. However, this field is not currently enabled. These values are reserved for future use.
- **Possible values:**
  - **P** — Email on every post
  - **D** — Daily digests
  - **W** — Weekly digests
  - **N** — Never

### DigestFrequency

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Required. The frequency for sending the member’s personal email digest for the Experience Cloud site. The default value is `D`. However, daily and weekly personal digests aren’t currently available in sites. These values are reserved for future use.
- **Possible values:**
  - **D** — Daily
  - **W** — Weekly
  - **N** — Never

### LastChatterActivityDate

- **Type:** date
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The last time the member posted or commented in the Experience Cloud site.

### MemberId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of a person who is a member of an Experience Cloud site.

### NetworkId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the Experience Cloud site that the member is part of.

### PreferencesDisableAllFeedsEmail

- **Type:** boolean
- **Properties:** Filter, Update
- **Description:** When `false`, the member can automatically receive email for updates in the Experience Cloud site, based on the types of feed emails and digests the member has enabled.

### PreferencesDisableBestAnswerEmail

- **Type:** boolean
- **Properties:** Filter, Update
- **Description:** When `false`, the member automatically receives email when someone selects their answer to a post as best. Available in API 46.0 and later.

### PreferencesDisableBookmarkEmail

- **Type:** boolean
- **Properties:** Filter, Update
- **Description:** When `false`, the member automatically receives email every time someone comments on a feed item after the member has bookmarked it.

### PreferencesDisableChangeCommentEmail

- **Type:** boolean
- **Properties:** Filter, Update
- **Description:** When `false`, the member automatically receives email every time someone comments on a change the member has made, such as an update to their profile.

### PreferencesDisableDirectMessageEmail

- **Type:** boolean
- **Properties:** Filter, Update
- **Description:** When `false`, the member automatically receives email every time someone sends them a direct message in the Experience Cloud site.

### PreferencesDisableEndorsementEmail

- **Type:** boolean
- **Properties:** Filter, Update
- **Description:** When `false`, the member automatically receives email every time someone endorses them for a topic.

### PreferencesDisableFollowersEmail

- **Type:** boolean
- **Properties:** Filter, Update
- **Description:** When `false`, the member automatically receives email every time someone in the Experience Cloud site starts following the member.

### PreferencesDisableItemFlaggedEmail

- **Type:** boolean
- **Properties:** Filter, Update
- **Introduced:** API version 29.0
- **Description:** When `false`, the user automatically receives email every time a member flags a post or comment. This setting only applies for community moderators (with the Moderate Experiences Feeds permission) and group owners or managers.

### PreferencesDisableLaterCommentEmail

- **Type:** boolean
- **Properties:** Filter, Update
- **Description:** When `false`, the member automatically receives email every time someone comments on a feed item after the member has commented on the feed item.

### PreferencesDisableLikeEmail

- **Type:** boolean
- **Properties:** Filter, Update
- **Description:** When `false`, the member automatically receives email every time someone comments on a feed item after the member has liked the feed item.

### PreferencesDisableMarketingCloudEmail

- **Type:** boolean
- **Properties:** Filter, Update
- **Introduced:** API version 41.0
- **Description:** When `false`, the member automatically receives marketing emails sent by Journey Builder.

### PreferencesDisableMentionsPostEmail

- **Type:** boolean
- **Properties:** Filter, Update
- **Description:** When `false`, the member automatically receives email every time the member is mentioned in posts.

### PreferencesDisableMessageEmail

- **Type:** boolean
- **Properties:** Filter, Update
- **Description:** When `false`, the member automatically receives email every time the member is sent a Chatter message.

### PreferencesDisableProfilePostEmail

- **Type:** boolean
- **Properties:** Filter, Update
- **Description:** When `false`, the member automatically receives email every time someone posts to the member’s profile.

### PreferencesDisableSharePostEmail

- **Type:** boolean
- **Properties:** Filter, Update
- **Description:** When `false`, the member automatically receives email every time the member’s post is shared.

### PreferencesDisCommentAfterLikeEmail

- **Type:** boolean
- **Properties:** Filter, Update
- **Description:** When `false`, the member automatically receives email every time someone comments on a post the member has liked.

### PreferencesDisMentionsCommentEmail

- **Type:** boolean
- **Properties:** Filter, Update
- **Description:** When `false`, the member automatically receives email every time the member is mentioned in comments.

### PreferencesDisProfPostCommentEmail

- **Type:** boolean
- **Properties:** Filter, Update
- **Description:** When `false`, the member automatically receives email every time someone comments on posts on the member’s profile.

### ReputationPoints

- **Type:** double
- **Properties:** Filter, Sort, Update
- **Description:** The number of reputation points the user has accumulated by performing actions in the Experience Cloud site.

## Usage

Use this object to query members of a certain Experience Cloud site and to update their email notification settings. If you have Modify All Data, View All Data, or Create and Set Up Experiences, you can view all members of any Experience Cloud site, regardless of your own membership. If you have Modify All Data or Create and Set Up Experiences, you can also update any member’s email settings. Users without these permissions can update their own email settings and can see members of the Experience Cloud sites that they’re also members of.

You can directly update reputation points for a member via the Salesforce API. You can also use Apex triggers to send custom notifications based on changes to reputation points.

