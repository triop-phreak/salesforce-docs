---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8ee2be626a58bf726b6032df6576d8f2769c070da1de6d67af9a8e746c360d6e
title: Engagement Interactions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwr-node/exp-cloud-lwr/guides/exp-cloud-lwr/data-management/event-reference/event-engagement-interactions.md
canonical_url: https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/event-engagement-interactions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d0eb602ea32503de48e80755dcb336758cfd7e83676d69bec0deff358f763bfa
products:
  - Experiences
---

# Engagement Interactions

An engagement interaction occurs when a customer engages with your site through buttons, links, or other page elements.

|Interaction Name|Description|
|----------------|-----------|
|anchor-click|Captures any anchor click.|
|button-click|Captures any button click.|
|page-scroll-to-bottom|Captures when a user scrolls to the bottom of the page.|
|page-view|Captures the event when a user views a page.|

## Fields

|Field|Type|Details|
|-----|----|-------|
|`attributes`|object|A dictionary of values that you supply.|
|`linkhref`|string|The web address of the link to capture.|
|`name`|string|Required. The event name.|

## Anchor Click Interaction Event

```javascript

event.target.dispatchEvent(
    new CustomEvent('experience_interaction', {
        bubbles: true,
        composed: true,
        detail: {
            name: 'anchor-click',
            linkHref: 'https://expectedUrl'
            attributes: {
                buttonLabel: 'Click here'
            },
        },
    })
);

```

## Button Click Interaction Event

```javascript

event.target.dispatchEvent(
    new CustomEvent('experience_interaction', {
        bubbles: true,
        composed: true,
        detail: {
            name: 'button-click',
            attributes: {
                buttonLabel: 'Click here'
            }
        },
    })
);
```

