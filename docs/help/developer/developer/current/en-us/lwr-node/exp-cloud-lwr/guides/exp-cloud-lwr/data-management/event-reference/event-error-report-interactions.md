---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5bc8dd56bd898b639cb5d61b3c134390dedfc129c9304e63937214fa0f4e7660
title: Error Report Interactions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwr-node/exp-cloud-lwr/guides/exp-cloud-lwr/data-management/event-reference/event-error-report-interactions.md
canonical_url: https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/event-error-report-interactions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 918ec1eaff52d3edf3d870a5026fd0bdd3e20c7b8ab7fd05d9740105a1775678
products:
  - Experiences
---

# Error Report Interactions

Error interactions capture when an error occurs on your site.

|Interaction Name|Description|
|----------------|-----------|
|error|Captures errors that occur on your site.|

## Fields

|Field|Type|Details|
|-----|----|-------|
|`attributes`|object|A dictionary of values that you supply.|
|`id`|string|Required. A unique ID representing the error type.|
|`name`|string|Required. The event name.|

## Error Report Event

```javascript

event.target.dispatchEvent(
    new CustomEvent('experience_interaction', {
       bubbles: true,
       composed: true,
       detail: {
          name: 'error',
          id: 'error-id-1',
          attributes: {
             type: "api-error",
             message: "503: service not available"
          },
       },
    })
);

```

