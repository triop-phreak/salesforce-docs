---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cf08a90701f6e420237093d661169aa67fac47b904654440b754378d5d241895
title: Engagement Interaction (DELETE, GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/engagement/connect-resources-delete-get-engagement-interactions.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-delete-get-engagement-interactions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2b6ff9d6a377d014a61b07e85e52294c16561c46d72a27a67385c630aac38a8d
products:
  - Industry Solutions
---

# Engagement Interaction (DELETE, GET)

Resource for getting or deleting an engagement interaction record.

## Resource



```nolang
/connect/service-excellence/engagement-interactions/${engagementInteractionId}
```

## Resource Example



```nolang
https://yourInstance.salesforce.com/services/data/v68.0/connect/service-excellence/engagement-interactions/${engagementInteractionId}
```

## Available Version

55.0

## Requires Chatter

No

## HTTP Methods

DELETE, GET

## Response Body for GET

[Engagement Interaction Fetch Output](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-engagement-interaction-fetch-output.md)
