---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f96db174929080346d6b88fb5825d6b08a6777e6fd69ab72605484dab462094f
title: Context Node ID Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/connect-requests-context-node-id-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-context-node-id-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ae478aa952d1198810fb84dcfc4f429f5bf2206818e2f99387c8b54bc3ac5cee
products:
  - Industry Solutions
---

# Context Node ID Input

Input representation of the list of context node IDs to create the relationship nodes for.

## JSON Example



```nolang
{
  "contextNodeIds": [
    "11oxx000001G3dtAAC",
    "11oxx000001G3duAAC"
  ]
}
```

## Properties

| Name             | Type   | Description                                                                                                                                   | Required or Optional | Available Version |
| ---------------- | ------ | --------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `contextNodeIds` | String | List of context node IDs to create the relationship nodes by adding them as child nodes to the context node that’s specified in the endpoint. | Required             | 61.0              |
