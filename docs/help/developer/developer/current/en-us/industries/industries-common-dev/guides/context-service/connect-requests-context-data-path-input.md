---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 029d66b422389235468e395ae5970a764067b2469bf545826fd8559aa938268d
title: Context Data Path Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/connect-requests-context-data-path-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-context-data-path-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 43e4fcff1c5e22bc3df495d7f48ba5e3ee077f9f5efec12dcd50725e619c80c1
products:
  - Industry Solutions
---

# Context Data Path Input

Input representation of the data path to a context record.

A data path identifies one record in a context. Use a single record ID for a root record. To identify a nested record, list the parent record ID first and then each child record ID in order.

## JSON Example



```nolang
{
  "dataPath": [
    "001xx000003GaX6AAK"
  ]
}
```

## Properties

| Name       | Type     | Description                                                     | Required or Optional | Available Version |
| ---------- | -------- | --------------------------------------------------------------- | -------------------- | ----------------- |
| `dataPath` | String[] | Ordered list of record IDs that identifies the record to query. | Required             | 60.0              |
