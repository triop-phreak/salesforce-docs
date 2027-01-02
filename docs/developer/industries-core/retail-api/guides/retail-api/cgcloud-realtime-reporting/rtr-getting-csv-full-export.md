---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bebf64d610f3d491b16cc1a8c553eecd728c2f732d66b6feeca013c63ff1664c
title: Getting CSV Full Export
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/cgcloud-realtime-reporting/rtr-getting-csv-full-export.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/rtr-getting-csv-full-export.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: acf24cbccd9e6a862e0a6ee445cd582835768db67c5e1b42ed8d4f94f35b5bce
products:
  - Consumer Goods
---

# Getting CSV Full Export

After you’ve retrieved the access token, the actual full export file can be requested.

## cURL example:


```nolang
curl --location --request GET 'https://int-vir-us.consumergoodscloudprocessingservices.com/api/v1/files/getcsv/{{csvGuid}}?path=full
--header 'Content-Type: application/json' \
--header 'Authorization: Bearer {{access_token}}'
```

The response is a binary file that must be stored. The format of this file is `<filename>.csv`. This archive can then be opened with a compression software.

