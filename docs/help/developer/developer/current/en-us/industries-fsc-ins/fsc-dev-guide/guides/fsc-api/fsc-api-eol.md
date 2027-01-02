---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e352be6e9c098522137e344e22350d3c984aa3d4a78363c13f8c156562ec1d69
title: API End-of-Life Policy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/fsc-api-eol.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/fsc-api-eol.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ce5628ec11abd366b66c55cb22397adb67a331a7fb0db3a50d6e74c95cde209d
products:
  - Financial Services
---



# API End-of-Life Policy

Salesforce is committed to supporting each API version for a minimum of three years from the date of first release. In order to mature and improve the quality and performance of the API, versions that are more than three years old sometimes are no longer supported.

Salesforce notifies customers who use an API version scheduled for deprecation at least one year before support for the version ends.


|Salesforce API Versions|Version Support Status|Version Retirement Info|
|-----------------------|----------------------|-----------------------|
|Versions 31.0 through 68.0|Supported.| |
|Versions 21.0 through 30.0|As of Summer ’25, these versions are retired and unavailable.|[Salesforce Platform API Versions 21.0 through 30.0 Retirement](https://help.salesforce.com/s/articleView?id=000389618&type=1)|
|Versions 7.0 through 20.0|As of Summer ’22, these versions are retired and unavailable.|[Salesforce Platform API Versions 7.0 through 20.0 Retirement](https://help.salesforce.com/s/articleView?id=000380623&type=1)|


If you request any resource or use an operation from a retired API version, REST API returns the `410:GONE` error code.

To identify requests made from old or unsupported API versions, use the free [API Total Usage](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_eventlogfile_apitotalusage.htm) event type.

