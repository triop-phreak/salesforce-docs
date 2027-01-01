---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ec5e8079660cc90a4649665f0e78eb9af391905b782d95d48287279444001a8b
title: CURRENCYRATE
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/customize_functions_currencyrate.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.customize_functions_currencyrate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 55c28f919a98212af357b10c31ed605d93fc07153205efaaa3776268e81dd428
description: Returns the conversion rate to the corporate currency for the given currency ISO code. If the currency is invalid, returns 1.0.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# CURRENCYRATE

Returns the conversion rate to the corporate currency for the given currency ISO code. If the currency is invalid, returns 1.0.

## Use

`CURRENCYRATE(currency_ISO_code)` and replace currency\_ISO\_code with a currency ISO code, such as “USD”.

![Function Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_example.png)

Function Example `CURRENCYRATE(”USD”)` returns the conversion rate to US dollars.