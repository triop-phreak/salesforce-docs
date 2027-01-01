---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 377affeac5f40174d6db874e614de6ecdf9f170309a5deac739e12bad000e5c8
title: Consent Interactions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwr-node/exp-cloud-lwr/guides/exp-cloud-lwr/data-management/event-reference/event-consent-interactions.md
canonical_url: https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/event-consent-interactions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3594f0435fca87b93db401cc1868007481ceb7311222fd52ac5d8ffde1b79fcb
products:
  - Experiences
---

# Consent Interactions

Consent interactions capture whether a user opts into or out of tracking cookies.

|Interaction Name|Description|
|----------------|-----------|
|set-consent|Captures the user-consent value.|

## Fields

|Field|Type|Details|
|-----|----|-------|
|`name`|string|Required. The event name.|
|`value`|string|Indicates whether the user opts in to cookie tracking (`true`) or opts out (`false`).|

## Opt-in Event

```javascript

event.target.dispatchEvent(
    new CustomEvent('experience_interaction', {
       bubbles: true,
       composed: true,
       detail: {
          name: 'set-consent',
          value: true,
       },
    })
);

```

## Opt-out Event

```javascript

event.target.dispatchEvent(
    new CustomEvent('experience_interaction', {
       bubbles: true,
       composed: true,
       detail: {
          name: 'set-consent',
          value: false,
       },
    })
);

```

