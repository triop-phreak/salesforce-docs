---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8703728864780b66715725f51ae5085fe063d9f1d650193e6a8019a838a86587
title: LWC Migration for Record Home Pages
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/migrate/migrate-lwc.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/migrate-lwc.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 394615a00c62155fedac321b7f454f44216ede602d9f2aa463f5b6fe649fbf37
products:
  - Salesforce Platform
---
# LWC Migration for Record Home Pages

As part of the LWC enablement program at Salesforce, a majority of record home pages for standard objects have been converted to LWC, including details, highlights, and related lists. This change applies to Lightning Experience and the Salesforce mobile app. This change doesn’t apply to the Field Service mobile app.

Converting record home pages to use LWC results in faster page load and rendering, which is noticeable especially in large page layouts for creating, editing, or viewing a record.

For more information on objects and record pages supported for LWC, see [Supported Objects for LWC](https://developer.salesforce.com/docs/platform/lwc/reference/reference-objects-lwc.md).

A record home page has this URL pattern.

```html
https://my-domain-name.my.salesforce.com/lightning/r/ObjectApiName/RecordId/ViewOrEdit
```

For example, you can view an account’s record home page like this.

```html
https://my-dev-org.my.salesforce.com/lightning/r/Account/xxxxxxxxxxxxxxxQAD/view
```

When you work with an LWC-enabled record pages:

- Create from Lookup modal now supports Dynamic Forms.
- Create from Lookup modal now displays using LWC.
- Create from Lookup modal is now URL addressable.

**See Also**

- [_Salesforce Developers’ Blog:_ Unlocking Aura-to-LWC Migration at Salesforce](https://developer.salesforce.com/blogs/2023/01/unlocking-aura-to-lwc-migration-at-salesforce)
