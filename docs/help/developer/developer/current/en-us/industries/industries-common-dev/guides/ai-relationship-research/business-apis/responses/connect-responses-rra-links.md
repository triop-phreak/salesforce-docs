---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 982808c8dab45d42dd7add4446b553630fa64a426b6e9a9056f9a27d5eafbf42
title: RRA Links
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/ai-relationship-research/business-apis/responses/connect-responses-rra-links.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-rra-links.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 58c5529c4cc66041cb65ba31e877ac3bbe1c52c7dcf20c9cd28eb14a7a6f2fda
products:
  - Industry Solutions
---

# RRA Links

Hypermedia links for related actions or resources.

## JSON Example

Sample response when status is QUEUED.



```nolang

  "links": {
    "insight": "/services/data/v67.0/connect/relationship-research/insights/{insightId}",
    "status": "/services/data/v67.0/connect/relationship-research/insights/jobs/{jobId}"
  }

```

## Properties

| Property Name | Type   | Description                                               | Filter Group and Version | Available Version |
| ------------- | ------ | --------------------------------------------------------- | ------------------------ | ----------------- |
| `generate`    | String | URL of the resource that generates relationship insights. | Big, 67.0                | 67.0              |
| `insight`     | String | URL of the relationship insight resource.                 | Big, 67.0                | 67.0              |
| `jobStatus`   | String | URL of the job status resource.                           | Big, 67.0                | 67.0              |
| `self`        | String | URL of the current relationship insight resource.         | Big, 67.0                | 67.0              |
