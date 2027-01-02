---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bb0a92c5d85842b3aed436ea23cc4e759a01feb08bd70b94bc35fb65d7242aec
title: ApexEmailNotification
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v68.0/tooling-objects/tooling-apexemailnotification.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-apexemailnotification.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5e8cbb1a8942d9b26a7af880f23c10ca41bbe059c320a503817b7fa27ab4f1ca
products:
  - Salesforce Platform
---
# ApexEmailNotification

Stores a Salesforce user ID or external email address to be notified when unhandled Apex exceptions occur.

**important:** System-generated emails from an unverified email-sending domain aren’t delivered, even if the From email address is verified. See [Requirements to Send Email from Salesforce](https://help.salesforce.com/s/articleView?id=xcloud.security_email_verification_requirements.htm&language=en_US&type=5).

**note:** Each ApexEmailNotification contains either an email or a user ID, but not both.

## Version

Introduced in API version 35.0.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE`, `GET`, `HEAD`, `PATCH`, `POST`, `Query`

## Fields

### Email

- **Type:** string
- **Required:** No
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The external email address to which the notification is sent. Mutually exclusive with the `UserId` field.

### UserId

- **Type:** reference
- **Required:** No
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** ID of the user to which the notification is sent. Mutually exclusive with the `Email` field.

This is a relationship field.
- **Relationship name:** User
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-user.html)

## Usage

To notify users of your org at the email addresses they have on record, use `UserId`. To notify external users or alternate email addresses, use `Email`.

