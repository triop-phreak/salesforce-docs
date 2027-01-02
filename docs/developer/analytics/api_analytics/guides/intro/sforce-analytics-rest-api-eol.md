---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 77b860a02bfbcb82be27d73dee5e60c66a31c61f4fcb01bdca0b6b8eac8cf60e
title: API End-of-Life Policy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/api_analytics/guides/intro/sforce-analytics-rest-api-eol.md
canonical_url: https://developer.salesforce.com/docs/analytics/salesforce-analytics-rest-api/guide/sforce-analytics-rest-api-eol.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6843b5770fa1af9b8951eef59259e4d7713af015eae51837cb489460c46e15aa
products:
  - CRM Analytics
---

# API End-of-Life Policy

Salesforce is committed to supporting each API version for a minimum of three years from the date of first release. In order to mature and improve the quality and performance of the API, versions that are more than three years old might cease to be supported.

When an API version is to be deprecated, advance notice is given at least one year before support ends. Salesforce will directly notify customers using API versions planned for deprecation.

|Salesforce API Versions|Version Support Status|Version Retirement Info|
|-----------------------|----------------------|-----------------------|
|Versions 31.0 through 66.0|Supported.| |
|Versions 21.0 through 30.0|As of Summer ’25, these versions are retired and unavailable.|[Salesforce Platform API Versions 21.0 through 30.0 Retirement](https://help.salesforce.com/s/articleView?id=000389618&type=1)|
|Versions 7.0 through 20.0|As of Summer ’22, these versions are retired and unavailable.|[Salesforce Platform API Versions 7.0 through 20.0 Retirement](https://help.salesforce.com/s/articleView?id=000380623&type=1)|

If you request any resource or use an operation from a retired API version, REST API returns `410:GONE` error code.

To identify requests made from old or unsupported API versions of REST API, access the free API Total Usage event type.

