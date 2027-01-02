---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 904a0c94c329a1faa31dab5a54fbd5ca701c7adedad6d64f5ea80be474ddd98e
title: Tags for Record Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/interest-tagging/requests/connect-requests-tags-for-recor.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-tags-for-recor.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7489211d60f45f7bd70ed22f82d0a32f29fc38661a2207edb0ff0e7c24a09db3
products:
  - Industry Solutions
---

# Tags for Record Input

Input representation of Interest Tags for a record.

## JSON Example



```nolang
{
  "tagsForRecord":{
      "recordId":"001i000001AWbWuabc",
      "tagIds":[
         “0TOi000001AWbWugta”,
         “0TOi000001AWbWugtb”
      ]
   }
}
```

## Properties

| Name       | Type     | Description                       | Required or Optional | Available Version |
| ---------- | -------- | --------------------------------- | -------------------- | ----------------- |
| `recordId` | String   | The Salesforce object record ID.  | Required             | 54.0              |
| `tagIds`   | String[] | The list of the Interest Tag IDs. | Required             | 54.0              |
