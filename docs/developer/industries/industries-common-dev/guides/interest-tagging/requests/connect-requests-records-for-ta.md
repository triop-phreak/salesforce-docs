---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 45c88b459aed8c20d048f7ae742b7ee2bf585d4520aba57adead1ca8f12a6076
title: Records for Tag Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/interest-tagging/requests/connect-requests-records-for-ta.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-records-for-ta.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c50ac5101d4aea651e08f6504a8568f26d2ff26795bbd1b68ea5320d40f4b82b
products:
  - Industry Solutions
---

# Records for Tag Input

Input representation of records for an Interest Tag.

## JSON Example



```nolang
{
   "recordsForTag":{
      "tagId":"0TOi000001AWbWugta",
      "recordIds":[
         “001i000001AWbWuabc”,
         001i000001AWbWuabd”
      ]
   }
}
```

## Properties

| Name        | Type     | Description                       | Required or Optional | Available Version |
| ----------- | -------- | --------------------------------- | -------------------- | ----------------- |
| `recordIds` | String[] | The Salesforce object record IDs. | Required             | 54.0              |
| `tagId`     | String   | The ID of an Interest Tag.        | Optional             | 54.0              |
