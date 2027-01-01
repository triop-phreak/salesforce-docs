---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 12be5e9ad2c6d177345903651e4c715baf5207a0bbbdf58c3fe451ba4cc9bdc3
title: Search Interactions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwr-node/exp-cloud-lwr/guides/exp-cloud-lwr/data-management/event-reference/event-search-interactions.md
canonical_url: https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/event-search-interactions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0408e9b772ea2bb52cfc426150a36af316b9ef36dcf1e055c18a4f797f29b171
products:
  - Experiences
---

# Search Interactions

A search interaction occurs when a user performs a search on your site.

|Interaction Name|Description|
|----------------|-----------|
|category-search|Captures an event that occurs when a user selects a category during a search. Available in package version 1.3 and later.|
|search|Captures a search event on your site.|

## Fields

|Field|Type|Details|
|-----|----|-------|
|`attributes`|object|A dictionary of values that you supply.|
|`categoryId`|string|The ID of a category from a commerce site that the site visitor selects. Must be classified as a category-based search.|
|`name`|string|Required. The event name.|
|`searchQuery`|string|A value that the site visitor supplies representing a search query.|

## Search Event

```javascript

event.target.dispatchEvent(
   new CustomEvent('experience_interaction', {
      bubbles: true,
      composed: true,
      detail: {
         name: 'search',
         searchQuery: input7.value,
         attributes: {
            searchFacetList: ['color', 'size'],
            searchType: ['product'],
            numberOfResultsRequested: 12,
            resultPageOffset: 10,
            sortType: 'asc',
            correlationId: 'X-239-22-0',
         },
      },
   })
);

```

