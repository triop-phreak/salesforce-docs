---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 617a7e9b364b41510b6932cf3f19a571c12cb1d26bc3da0709c5d9cf1d2e0e7e
title: Person Account Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/referral-marketing/guides/referral-marketing/requests/connect-requests-person-account-input.md
canonical_url: https://developer.salesforce.com/docs/marketing/referral-marketing/guide/connect-requests-person-account-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1ec6268b44d622390f45d4085171a9e0b72cc90a273b7dd596e980d8a01f1b57
products:
  - Marketing
---

# Person Account Input

Input representation of a advocate’s person account details.

The following sections describe the properties of this request.

## `additionalPersonAccountFieldValues`

**Type:** Map\<String, String>

**Description:** Custom fields for a person account in the form of API names and string values.

**Required or Optional:** Optional

**Available Version:** 59.0

## `allowDuplicateRecords`

**Type:** Boolean

**Description:** Indicates whether to allow creation of a duplicate person account if matching details are found (`true`) or not (`false`). The default value is `false`.

**Required or Optional:** Optional

**Available Version:** 59.0

## `email`

**Type:** String

**Description:** Email of the advocate.

**Required or Optional:** Required

**Available Version:** 59.0

## `firstName`

**Type:** String

**Description:** First name of the advocate.

**Required or Optional:** Required

**Available Version:** 59.0

## `mobilePhone`

**Type:** String

**Description:** Mobile phone of Person Account that's used as a primary identifier for referral enrollment.

**Required or Optional:** Required

**Available Version:** 68.0

## `lastName`

**Type:** String

**Description:** Last name of the advocate.

**Required or Optional:** Required

**Available Version:** 59.0

