---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 88bc10f02740db036213ada3c5c91b6ea7b3716049429b78fb5046ce304657ba
title: "Handlebars Helper Function: isEmailAddress"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/handlebars/reference/utility/mcn-handlebars-reference-utility-isemailaddress.md
canonical_url: https://developer.salesforce.com/docs/marketing/handlebars-for-marketing-cloud-next/references/mcn-handlebars-utility-references/mcn-handlebars-reference-utility-isemailaddress.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 902a0c8b87fffc6ab60888b80646472edd96b18fe670cb3c026b20e1e4af4e53
products:
  - Marketing Cloud Next
---
# Handlebars Helper Function: isEmailAddress

Tests whether an email address is structurally valid.

**note:** This helper doesn't verify that an email address or domain exists. It only checks whether the supplied address aligns with the standardized structure of an email address.

## Syntax

```handlebars
{{isEmailAddress emailAddress}}
```

## Parameters

| Parameter      | Type   | Description                          |
| -------------- | ------ | ------------------------------------ |
| `emailAddress` | String | Required. The email address to test. |

## Return Value

The function returns `true` if `emailAddress` is structurally valid. Otherwise, it returns `false`.

## Usage Example

This example checks whether an email address is structurally valid.

```handlebars
{{isEmailAddress "tomas.santos@example.org"}}
```

The function returns `true`.

This table lists results for several other examples, and explains why an example returns `true` or `false`.

| Function Call                                       | Result  | Notes                                                                     |
| --------------------------------------------------- | ------- | ------------------------------------------------------------------------- |
| `{{isEmailAddress "pooja.chatterjee@example.com"}}` | `true`  |                                                                           |
| `{{isEmailAddress "pooja.chaterjee@example"}}`      | `true`  | An email domain can omit a top-level domain, such as `.com`.              |
| `{{isEmailAddress "pooja.chatterjeeexample.com"}}`  | `false` | This address is missing an at sign.                                       |
| `{{isEmailAddress "pooja@chatterjee@example.com"}}` | `false` | This address contains two at signs.                                       |
| `{{isEmailAddress "@example.com"}}`                 | `false` | This address is missing the local part, which appears before the at sign. |
| `{{isEmailAddress "pooja.chatterjee@.com"}}`        | `false` | This address is missing a second-level domain.                            |

## Availability

This helper became available in Winter ’27.
