---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0d0055fc384e7846220efb6440a94e8d413614d967c569b93c0657c884251921
title: Operating Hours
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/base-data-model-mapping-operating-hours.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/base-data-model-mapping-operating-hours.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 34da796735f4d659c98e1ec211677c0c3708cd7f7c94110e5344a5e0dc5aa079
products:
  - Consumer Goods
---
# Operating Hours

This object contains only existing fields. The Consumer Goods Cloud Enhanced Platform Data Model adds no new fields.

## Existing fields

|Field|Usage|Required for Functionality|
|---|---|---|
|`TimeZone`|Stores the time zone of the store hours. Adjusts the hours for the difference between the device time of the sales representative and the local time of the store.|Yes|
|`Name`|Stores the name of the operating hours record.|Yes|
