---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f29ae866ec8f3abc436db995787b83e675b92804fd287c1a61e1fde6dd6612ef
title: Getting CSV Delta Export
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/cgcloud-realtime-reporting/rtr-getting-csv-delta-export.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/rtr-getting-csv-delta-export.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 118bacc117b185d1588ee75c953bf6768dcd0bbef35a4e63a061d6f715666bcd
products:
  - Consumer Goods
---

# Getting CSV Delta Export

Once the actual export file is requested, the CSV delta export file can be requested.

## cURL example:


```nolang
curl --location --request GET 'https://int-vir-us.consumergoodscloudprocessingservices.com/api/v1/files/getcsv/{{csvGuid}}?path=delta
--header 'Content-Type: application/json' \
--header 'Authorization: Bearer {{access_token}}'
```

The response is a binary file that must be stored. Its format is `<filename>.csv`. This archive can then be opened with a compression software.

