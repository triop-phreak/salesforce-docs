---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a5c5802da07b13f5506610e766c34c4708cd899056e4c23f167fae757badcc46
title: Location
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/base-data-model-mapping-location.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/base-data-model-mapping-location.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 84a780ce0137416478b51690c553edc06aeb448945270d67e5c3b5d7bc2f8392
products:
  - Consumer Goods
---
# Location

## Existing fields

|Field|Usage|Required for Functionality|
|---|---|---|
|`VisitorAddressId`|References the address where visitors find the location. Looks up the address of the store.||

## New fields

|Field|Usage|Required for Functionality|
|---|---|---|
|`InternalOrganizationUnitId`|Limits the configuration to the sales organization of the sales representative.||
