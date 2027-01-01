---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ff36f803ac82963cb8552e08ce2a150410595a52aa1b2af5c4b2dd3cf1f5a7ed
title: Email Interactions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwr-node/exp-cloud-lwr/guides/exp-cloud-lwr/data-management/event-reference/event-email-interactions.md
canonical_url: https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/event-email-interactions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d5e65681f935051c18cd6ea8bfe92cae079e75835b7fafcfc9a588854fc08769
products:
  - Experiences
---

# Email Interactions

An email interaction occurs when a user updates or adds an email in your site.

|Interaction Name|Description|
|----------------|-----------|
|email-update|Captures the email of the site visitor.|

## Fields

|Field|Type|Details|
|-----|----|-------|
|`email`|string|The email of the site visitor.|
|`name`|string|Required. The event name.|

## Email Event

```javascript

event.target.dispatchEvent(
    new CustomEvent('experience_interaction', {
       bubbles: true,
       composed: true,
       detail: {
          name: 'email-update',
          email: 'genie@example.com'
       },
    })
);

```

