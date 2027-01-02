---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 08d7cfcbffeedfa5cf39764741808aec6913789ee601052dfe0419ea119cf74c
title: UserPreference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-userpreference.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-userpreference.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4799adafadcb05c91ed104845ba99f1bd66c89c6eebb38c624dac7dc915a4c3a
products:
  - Salesforce Platform
---
# UserPreference

Represents a functional preference for a specific user in your organization.

## Version

Introduced in API version 9.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- Customer Portal users can't access this object.
- Only users with the View All Data or Manage Users permission can access UserPreference records of other users but all users can access their own UserPreference record.

  **note:** This behavior does not affect other types of user access such as Create or Edit.

## Fields

### Preference

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The name of the user preference. Supported values are:
- **Possible values:**
  - **57** — 57
  - **58** — 58
  - **91** — 91
  - **92** — 92
  - **93** — 93
  - **94** — 94
  - **96** — 96
  - **97** — 97
  - **98** — 98
  - **99** — 99
  - **100** — 100
  - **101** — 101
  - **102** — 102
  - **108** — 108
  - **109** — 109
  - **111** — 111
  - **112** — 112
  - **113** — 113
  - **114** — 114
  - **118** — 118
  - **119** — 119
  - **120** — 120
  - **122** — 122
  - **131** — 131
  - **136** — 136

### UserId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the user associated with this role. The corresponding field label is **User ID**.

Admin users can create and edit preferences for other users.

Standard users can delete their own preferences only. For a standard user, the value of the `UserId` field must be their own UserId.
- **Relationship name:** User
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### Value

- **Type:** textarea
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The value of the user preference. For `Event Reminder Default Lead Time`, the values are increasing intervals of time from 0 minutes to 2 days. For `Task Reminder Default Time`, the values are half-hours from 12:00 AM to 11:30 PM. To view the respective sets of values, access the Reminders in your personal settings in the online application.

## Usage

Use this object to query the set of currently configured user preferences in your organization. In your client application, you can query the User object to obtain valid User IDs to access the UserPreference object.

All users can invoke the supported calls with this object. Standard users can invoke these calls, but only on their own preferences.

