---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dba18eee8b28e21fcbe94c853138a314404b6ac8229a2401016ec51c6e7b2f65
title: "Type Alias: WelcomeImage"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v2.1/type-aliases/WelcomeImage.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v21/WelcomeImage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d7ce18a49250a79c0a047744fa4512e86b2f7045730ea8bdd3087f3276de76e7
products:
  - Tableau Next
---
# Type Alias: WelcomeImage

> **WelcomeImage**: `object`

Welcome-screen image override for the themed agent panel.
`alt` is the accessible text (kept empty for decorative illustrations when
the agent title is already shown alongside).

## Type declaration

### alt?

> `optional` **alt**: `string`

Alternative text for screen readers.

### src

> **src**: `string`

Trusted HTTPS or `/img/` image URL.
