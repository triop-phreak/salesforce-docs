---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aedb8648cf0d4244c975dbb1d138f06fa8764ee5fbd8f79790be06ff4ac1fb6b
title: OutOfOffice
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-outofoffice.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-outofoffice.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3ea8953706d6b9122af41520107a45a020d9890e063999969097b5159c3917df
products:
  - Salesforce Platform
---
# OutOfOffice

Represents a user-set value on a profile that shows when the user intends to be out of the office.

## Version

Introduced in API version 40.0.

## Supported Calls

`create()`, `delete()`, `query()`, `undelete()`, `upsert()`, `update()`

## Special Access Rules
- In Lightning Experience, lets users set a message next to their name in Chatter to show when they plan to be out of the office. The message appears in Lightning Experience, Salesforce Classic, and mobile views. Messages expire automatically after their end date. You can control whether out-of-office functionality is available to your users. Set it up in the Out of Office section in **Setup** **Chatter Settings** .
- Only internal users can set an out-of-office message.

## Fields

### EndDate

- **Type:** datetime
- **Properties:** Create, Filter, Sort, Update
- **Description:** The date of the last day a person is out of the office. After the message expires, it goes away automatically.

### IsEnabled

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether an out-of-office message can be displayed for a user. The default value is `true`.
- **Default value:** false

### Message

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The message portion of the out-of-office message. This text, along with start and end dates, is appended to the user’s name in the Salesforce user interface. The maximum length of this string is 40 characters.

### StartDate

- **Type:** datetime
- **Properties:** Create, Filter, Sort, Update
- **Description:** The date of the first day a person is out of the office.

### UserId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the user associated with the out-of-office message.
- **Relationship name:** User
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

## Usage

- Maximum message length is 60 characters.
- Users can set only their own out-of-office message. An admin can set an out-of-office message for any user.
- The out-of-office message can be set only for internal users.

