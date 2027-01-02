---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f0f4891b8094e9f1975bfd693791a6706dfdf179435bf87be38be9be54f2b23b
title: OrgWideEmailAddress
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-orgwideemailaddress.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orgwideemailaddress.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d93d801333f8f6d49fdfe3e9b64fffee849d744cf9feea96dace0e06d82dcd9e
products:
  - Salesforce Platform
---
# OrgWideEmailAddress

Represents an organization-wide email address for user profiles.

## Version

Introduced in API version 16.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- Only authenticated users with the View Setup and Configuration permission can access this object.

## Fields

### Address

- **Type:** email
- **Properties:** Create, Filter, Sort, Update
- **Description:** An email alias that can be used by users of your org.

### DisplayName

- **Type:** string
- **Properties:** Create, Filter, Sort, Update
- **Description:** The name used to identify the sender of the email.

### IsAllowAllProfiles

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** If `true`, any user profile in your organization can use this object. If `false`, only specified user profiles can use this object when sending email. If you do not have the appropriate user profile, you can’t use this object.

The default value is `false.`.
- **Default value:** false.

### IsVerified

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 58.0
- **Description:** Indicates whether `Address` is verified. Salesforce can send email from this organization-wide email address only when `IsVerified` is `true` and ownership of the email domain is verified. See [Requirements to Send Email from Salesforce](https://help.salesforce.com/s/articleView?id=xcloud.security_email_verification_requirements.htm&type=5) in Salesforce Help.

If "Skip verification for email addresses that  end in .invalid" is enabled on the  Deliverability page in Setup, `IsVerified` is `true` when `Address` ends in `.invalid`.

The default value is `false`.
- **Default value:** false

### Purpose

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Introduced:** API version 51.0
- **Description:** Indicates how an email address can be used. `UserSelection` allows users with the correct profile to select the address as the From address for an email.

Possible values are `DefaultNoreply`, `UserSelection`, `UserSelectionAndDefaultNoReply`.

## Usage

This object represents an email alias to use as the From address for an email, which can be selected by users with a user profile. You can pass in the OrgWideEmailAddress ID when calling `[sendEmail()](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_calls_sendemail.htm)` for a SingleEmailMessage.

