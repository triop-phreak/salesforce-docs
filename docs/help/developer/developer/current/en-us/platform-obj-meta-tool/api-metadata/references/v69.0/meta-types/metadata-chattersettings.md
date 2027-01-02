---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 927e4fe88dda3011aa2665a316bc5be67ef3874239e91064a54ab7ca5356dca6
title: ChatterSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-chattersettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-chattersettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 749ba37227ec6306d010a65f13ab2ed0def924a9be577865e3f4d3f1a6be0ca7
products:
  - Salesforce Platform
---

# ChatterSettings

Represents an org’s settings for their Chatter instance when Chatter is enabled for the org.

In the package manifest, all organization settings metadata types are accessed using the Settings name. See Settings for details.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

The ChatterSettings component appears in the `Chatter.settings` file, and is stored in the `settings` folder. The `.settings` files are different from other named components because there’s only one settings file for each settings component.

## Version

Introduced in API version 47.0.

## Fields

### allowChatterGroupArchiving

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether manual and automatic group archiving are allowed on all Chatter groups (`true`) or aren’t allowed (`false`).

In Setup, `allowChatterGroupArchiving` equates to the Chatter setting **Allow Group Archiving**.

### allowRecordsInChatterGroup

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether records can be associated with groups (`true`), or not (`false`). If groups already have record data, setting this field to `false` doesn’t delete it.

In Setup, `allowRecordsInChatterGroup` equates to the Chatter setting **Allow Records in Groups**.

### allowSharingInChatterGroup

- **Type:** boolean
- **Required:** No
- **Description:** Removed. The setting of this field has no effect on the org. Available in API version 47.0 only.

### enableApprovalRequest

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Approvals in Chatter are enabled for the org. When the value is `true`, users see approval requests as posts in Chatter feeds. Users can update their own Chatter feeds settings to opt out of receiving approval requests as Chatter posts. When the value is `false`, approval requests aren’t posted to Chatter. The default value is `false`.

In Setup, `enableApprovalRequest` equates to the Chatter setting **Allow Approvals**.

### enableCaseFeedRelativeTimestamps

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 48.0
- **Description:** In Case feeds, indicates whether to use relative (`true`) or absolute (`false`) date and time stamp formats on Case feed items. When the value is `true`, Case feed items show a relative timestamp (for example, `10m ago`). When the value is `true`, users can hover over the relative timestamp to see the absolute. When the value is `false`, Case feed items show an absolute timestamp (for example, `January 7, 2020 at 12:15PM`). When you change this setting, all timestamps in Case feeds reflect that change. The default value is `true`. In Setup, `enableCaseFeedRelativeTimestamps` equates to the Chatter setting **Show relative timestamp**.

### enableChatter

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Chatter is enabled for your org (`true`) or not (`false`).

### enableChatterEmoticons

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the automatic conversion of text characters, such as :), into a graphic emoticon is allowed in Chatter (`true`) or isn’t allowed (`false`).

In Setup, `enableChatter` equates to the Chatter setting **Allow Emoticons**.

### enableFeedEdit

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether qualified users can edit feed posts and comments (`true`) or not (`false`). Qualified users include:

- The author of the post or comment
- The person who owns the record that was posted to or commented on
- The Chatter or site moderator

In Setup, `enableFeedEdit` equates to the Chatter setting **Allow users to edit posts and comments**.

### enableFeedPinning

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether to allow the pinning of posts in a feed (`true`) or not (`false`). When set to `true`:

- Authorized users can pin posts to the top of the feed.
- The feed supports up to three pinned posts.
- Pinned posts stay pinned until they’re unpinned.

After post pinning is enabled, authorized users include admins and group owners and managers. Admins can also assign post pinning permission through permission sets or user profiles.

In Setup, `enableFeedPinning` equates to the Chatter setting **Allow post pinning**.

### enableFeedsDraftPosts

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether draft posts are automatically saved every seven seconds (`true`) or not (`false`). When set to `true`:

- Adds the My Drafts feed to the Chatter tab
- Saves draft posts automatically every seven seconds
- Makes drafts available in the My Drafts feed

When the user posts the entry, the draft is automatically removed from the My Drafts feed.

In Setup, `enableFeedsDraftPosts` equates to the Chatter setting **Allow draft posts**.

### enableFeedsRichText

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether to use the Rich Text Editor in the Chatter Publisher (`true`) or not (`false`). The rich text editor supports text formats, inline images, hyperlinks, and, when enabled for the org, code snippets.

In Setup, `enableFeedsRichText` equates to the Chatter setting **Allow users to compose rich text posts**.

### enableInviteCsnUsers

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether a licensed user can invite customers to private groups that the licensed user owns or manages (`true`) or not (`false`). When the value is set to `true`, licensed users can invite customers who are from outside org email domains. Invited customers can see information only in the groups that they're invited to. They can interact only with members of those groups.

In Setup, `enableInviteCsnUsers` equates to the Chatter setting **Allow customer invitations**.

### enableOutOfOfficeEnabledPref

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether to add an Out of Office setting to a user profile page (`true`), or to omit it (`false`). When the value is set to `true`, this option adds a control to user profile pages for setting a personal out-of-office message.

In Setup, `enableOutOfOfficeEnabledPref` equates to the Chatter setting **Users can set Out of Office message**.

### enableRichLinkPreviewsInFeed

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether to convert links in posts into embedded videos, images, and article previews (`true`) or not to convert the links (`false`).

In Setup, `enableRichLinkPreviewsInFeed` equates to the Chatter setting **Allow Rich Link Previews**.

### enableTodayRecsInFeed

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether to allow the posting of recommendations for using the Salesforce Today app in users’ feeds (`true`) or not (`false`). When set to `true`, automatically posts recommendations for using the Salesforce Today app in users’ feeds.

In Setup, `enableTodayRecsInFeed` equates to the Chatter setting **Allow Today Recommendations**.

### unlistedGroupsEnabled

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether to allow the creation of unlisted groups (`true`) or to prevent their creation (`false`). When the value is set to `true`, users can create unlisted groups. Unlisted groups don’t appear on the Groups list page. Membership in unlisted groups is by invitation only.

In Setup, `unlistedGroupsEnabled` equates to the Chatter setting **Enable Unlisted Groups**.

## Declarative Metadata Sample Definition

The following is an example of a Chatter.settings file.

```
<?xml version="1.0" encoding="UTF-8"?>
 <ChatterSettings xmlns="http://soap.sforce.com/2006/04/metadata">
     <allowChatterGroupArchiving>true</allowChatterGroupArchiving>
     <allowRecordsInChatterGroup>true</allowRecordsInChatterGroup>
     <enableApprovalRequest>true</enableApprovalRequest>
     <enableChatter>true</enableChatter>
     <enableChatterEmoticons>true</enableChatterEmoticons>
     <enableFeedEdit>true</enableFeedEdit>
     <enableFeedsDraftPosts>false</enableFeedsDraftPosts>
     <enableFeedsRichText>true</enableFeedsRichText>
     <enableInviteCsnUsers>true</enableInviteCsnUsers>
     <enableOutOfOfficeEnabledPref>false</enableOutOfOfficeEnabledPref>
     <enableRichLinkPreviewsInFeed>true</enableRichLinkPreviewsInFeed>
     <enableTodayRecsInFeed>true</enableTodayRecsInFeed>
     <unlistedGroupsEnabled>true</unlistedGroupsEnabled>
 </ChatterSettings>
```

The following is an example `package.xml` manifest that references the ChatterSettings definitions:

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>Chatter</members>
        <name>Settings</name>
    </types>
    <version>47.0</version>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

