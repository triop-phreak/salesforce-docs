---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4fe523dd485077913cd388f1d380c2c8b9254a619919167d13f86c0ae58ef8e9
title: Retrieving CSV Exports
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/cgcloud-realtime-reporting/rtr-retrieving-csv-exports.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/rtr-retrieving-csv-exports.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e084fe9577d0f54b8e191402840a5b1a3403d7fda0bd9a7dacb0342d6e7bd597
products:
  - Consumer Goods
---

# Retrieving CSV Exports

The response body is a binary file and can be saved locally. This file with the ending `csv.gz` is a zipped CSV file, so it must be extracted first.

## Endpoint

`<CGCloud Processing Services Integration>/api/v1/files/getcsv/{{csvGuid}}?path={{full or delta}}`

**note:** You can get the CGCloud Processing Services Integration value from the Processing Services Pairing App page in your Salesforce org.

## HTTP Method

GET

|URL Parameter|Mandatory|Sample Values|
|-------------|---------|-------------|
|`csvGuid`|Yes|3b549543-d420-401a-b424-29c7f3c75713|
|`path`|Yes|Must be either: <ul><li>tpm/long/export/full (to retrieve a full export)</li><li>tpm/long/export/delta (to retrieve a delta export)</li></ul>|

