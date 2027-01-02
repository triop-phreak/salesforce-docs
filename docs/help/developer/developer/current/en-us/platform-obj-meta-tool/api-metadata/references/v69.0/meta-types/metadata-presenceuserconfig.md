---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d08d6b560277606d883dcbf12bdcc84028383a49bd90d72f144dfc003f8e55c8
title: PresenceUserConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-presenceuserconfig.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-presenceuserconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c57a99af008532c0975b9d2b1b3b4d5ed41fb7d140118319a7d6759a2af59605
products:
  - Salesforce Platform
---
# PresenceUserConfig

Represents a configuration that determines a presence user’s settings.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

PresenceUserConfig components have the suffix `.presenceUserConfig` and are stored in the `presenceUserConfigs` folder.

## Version

Introduced in API version 44.0.

## Special Access Rules

This type is available only if Omni-Channel is enabled in your org.

## Fields

### acwExtensionDuration

- **Type:** int
- **Required:** No
- **Introduced:** API version 65.0
- **Description:** The maximum length of time, measured in seconds, an agent can spend on After Conversation Work (ACW) each time they extend the timer. You must set this field if `hasAcwExtensionEnabled` is set to `true`. Specify a value from 10 through 3600.

### afterConvoWorkMaxTime

- **Type:** int
- **Required:** No
- **Introduced:** API version 65.0
- **Description:** The maximum length of time, measured in seconds, an agent has to complete After Conversation Work (ACW). You must set this field if `hasAfterConvoWorkTimer` is set to `true`. Specify a value from 10 through 3600.

### assignments

- **Type:** [PresenceConfigAssignments](#presenceconfigassignments-type)
- **Required:** No
- **Description:** Specifies how presence configurations are assigned to Omni-Channel users. Presence configurations can be assigned to sets of users or to sets of profiles.

### capacity

- **Type:** int
- **Required:** Yes
- **Description:** Required. The maximum number of work units an agent can be assigned at one time.

### declineReasons

- **Type:** string[]
- **Required:** No
- **Description:** Specifies the list of decline reasons that an agent can select when they decline a work.

### enableAutoAccept

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether work items that are routed to agents are automatically accepted (`true`) or not (`false`). Available only if `enableDecline` is set to `false`.

### enableDecline

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether agents can decline work items that are routed to them (`true`) or not (`false`). Available only if `enableAutoAccept` is set to `false`.

### enableDeclineReason

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether agents can select a reason for declining work requests (`true`) or not (`false`). This can be selected only if decline reasons are enabled.

### enableDisconnectSound

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether a sound is played when agents are disconnected from Omni-Channel (`true`) or not (`false`).

### enableRequestSound

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether a sound plays with incoming work requests (`true`) or not (`false`). Set to `true` by default.

### hasAcwExtensionEnabled

- **Type:** boolean
- **Required:** No
- **Description:** If set to `true`, agents can extend their After Conversation Work (ACW) time. Available only if `hasAfterConvoWorkTimer` is set to `true`. If set to `true`, you must also set the `acwExtensionDuration` and `maxExtensions` fields. The default value is `false`Available in API version 65.0 and later..

### hasAfterConvoWorkTimer

- **Type:** boolean
- **Required:** No
- **Description:** If set to `true`, After Conversation Work (ACW) time can be configured for the user. If set to `true`, you must also set the `afterConvoWorkMaxTime` field. The default value is `false`Available in API version 65.0 and later..

### interruptibleCapacity

- **Type:** int
- **Required:** No
- **Introduced:** API version 57.0
- **Description:** Indicates the maximum number of work units using interruptible capacity that can be pushed to an agent at a time. An empty value defaults this field to the value set in the `capacity` field. Available in API version 57.0 and later when the Interruptible Capacity feature is enabled.

### label

- **Type:** string
- **Required:** Yes
- **Description:** The label of the presence configuration.

### maxExtensions

- **Type:** string
- **Required:** No
- **Introduced:** API version 65.0
- **Description:** The maximum number of times an agent can extend their After Work Conversation (ACW) time. Specify a value from 1 through 10. You must set this field if `hasAcwExtensionEnabled` is set to `true`.

### presenceStatusOnDecline

- **Type:** string
- **Required:** No
- **Description:** The presence status that’s automatically assigned to the agent when the agent declines a work item. Available only if `enableDecline` is set to `true`.

### presenceStatusOnPushTimeout

- **Type:** string
- **Required:** No
- **Description:** The presence status that’s automatically assigned to the agent when the agent doesn’t respond to a work item before push timeout occurs.

### userDisplayName

- **Type:** string
- **Required:** No

## PresenceConfigAssignments Type

Represents the assignments of an org’s profiles and users to a Presence configuration.

### Fields

#### profiles

- **Type:** [PresenceConfigProfileAssignments](#presenceconfigprofileassignments-type)
- **Required:** No
- **Description:** Specifies the profiles that are associated with a specific presence configuration.

#### users

- **Type:** [PresenceConfigUserAssignments](#presenceconfiguserassignments-type)
- **Required:** No
- **Description:** Specifies the users that are associated with a specific presence configuration.

## PresenceConfigProfileAssignments Type

Represents the profiles associated with a specific presence configuration.

### Fields

#### profile

- **Type:** string[]
- **Required:** No
- **Description:** Specifies the name of the profile associated with a specific presence configuration.

## PresenceConfigUserAssignments Type

Represents the users associated with a specific presence configuration.

### Fields

#### user

- **Type:** string[]
- **Required:** No
- **Description:** Specifies the username of the user associated with a specific presence configuration.

## Declarative Metadata Sample Definition

The following is an example of a PresenceUserConfig component.

```
<?xml version="1.0" encoding="UTF-8"?>
<PresenceUserConfig xmlns="http://soap.sforce.com/2006/04/metadata">
    <assignments>
        <profiles>
            <profile>standard</profile>
        </profiles>
        <users>
            <user>jdoe@example.com</user>
        </users>
    </assignments>
    <capacity>5</capacity>
    <declineReasons>Incorrect_queue</declineReasons>
    <enableAutoAccept>false</enableAutoAccept>
    <enableDecline>true</enableDecline>
    <enableDeclineReason>true</enableDeclineReason>
    <enableDisconnectSound>true</enableDisconnectSound>
    <enableRequestSound>true</enableRequestSound>
    <label>My presence configuration</label>
    <presenceStatusOnDecline>Away</presenceStatusOnDecline>
    <presenceStatusOnPushTimeout>Break</presenceStatusOnPushTimeout>
</PresenceUserConfig>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>PresenceUserConfig</name>
    </types>
    <version>44.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

