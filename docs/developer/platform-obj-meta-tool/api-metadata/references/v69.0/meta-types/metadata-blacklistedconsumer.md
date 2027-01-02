---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 959fe16cbece954633a47f9846247b7d20b47c2d72938f7a9befc8a8b444b007
title: BlacklistedConsumer
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-blacklistedconsumer.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-blacklistedconsumer.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a549a30584ef3cb941a2799cd021b1a39727b4894aeaa96190dd66ce48a7ac66
products:
  - Salesforce Platform
---

# BlacklistedConsumer

Represents a connected app that is inaccessible to your Salesforce org’s users.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

BlacklistedConsumer components have the suffix `.blacklistedConsumer` and are stored in the `blacklistedConsumers` folder.

## Version

Introduced in API version 49.0.

## Fields

### blockedByApiWhitelisting

- **Type:** boolean
- **Required:** Yes
- **Description:** Set to `true` to apply the Permitted Users policy, `Admin approved users are pre-authorized` to all connected apps in the org. This policy limits access to only users with the associated profile or permission set assigned to the app. Set to `false` to allow access to the connected app. False is the default value.

### consumerKey

- **Type:** string
- **Required:** Yes
- **Description:** Required. A value used by the consumer for identification of the connected app to Salesforce. Referred to as `client_id` in OAuth 2.0.

After you define and save the value, it can’t be edited. The value must be alphanumeric, can’t contain special characters or spaces, and must be between 8–256 characters. Consumer keys must be globally unique.

### consumerName

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the connected app being blocked.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. The primary label for the connected app record.

## Declarative Metadata Sample Definition

The following is an example of a component.

```
<BlacklistedConsumer xmlns="http://soap.sforce.com/2006/04/metadata">
    <consumerKey>testConsumerKey</consumerKey>
    <consumerName>testName</consumerName>
    <blockedByApiWhitelisting>false</blockedByApiWhitelisting>
    <masterLabel>myTest</masterLabel>
</BlacklistedConsumer>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>BlacklistedConsumer</name>
    </types>
    <version>49.0</version>
</Package>
```

## Usage

Use this type judiciously for connected apps that you want to make inaccessible to your org’s users. Blocking an app ends all current user sessions and prevents future sessions. To block malicious attempts to access your org’s data, we recommend using API Access Control instead. This feature restricts users from accessing your Salesforce APIs unless they are pre-authorized through an approved connected app.

