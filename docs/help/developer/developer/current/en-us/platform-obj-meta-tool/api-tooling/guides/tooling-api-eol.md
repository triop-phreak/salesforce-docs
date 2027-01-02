---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 898d3852211ab5519bfc47c633e8d8e35491b6d334aff710b37bc25532f4b3b1
title: API End-of-Life Policy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/guides/tooling-api-eol.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/guide/tooling-api-eol.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f5b19b0ea7172b41e3647370f48e8906237037bd2c5253683b6c970f7d4538e8
products:
  - Salesforce Platform
---

# API End-of-Life Policy

See which Tooling REST and SOAP API versions are supported, unsupported, or unavailable.

Salesforce is committed to supporting each API version for a minimum of 3 years from the date of first release. To improve the quality and performance of the API, versions that are over 3 years old sometimes are no longer supported.

Salesforce notifies customers who use an API version scheduled for deprecation at least 1 year before support for the version ends.

| Salesforce API Versions    | Version Support Status                                                                  | Version Retirement Info                                                                                                        |
| -------------------------- | --------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Versions 41.0 through 68.0 | Supported.                                                                              |                                                                                                                                |
| Versions 31.0 through 40.0 | Supported.<br/>Deprecated and unsupported from Summer ’27.<br/>Retired from Summer ’28. | [Salesforce Platform API Versions 31.0 through 40.0 Retirement](https://help.salesforce.com/s/articleView?id=005321531&type=1) |
| Versions 21.0 through 30.0 | As of Summer ’25, these versions are retired and unavailable.                           | [Salesforce Platform API Versions 21.0 through 30.0 Retirement](https://help.salesforce.com/s/articleView?id=000389618&type=1) |
| Versions 7.0 through 20.0  | As of Summer ’22, these versions are retired and unavailable.                           | [Salesforce Platform API Versions 7.0 through 20.0 Retirement](https://help.salesforce.com/s/articleView?id=000380623&type=1)  |

If you request any resource or use an operation from a retired API version, REST API returns the `410:GONE` error code.

If you request any resource or use an operation from a retired API version, SOAP API returns `500:UNSUPPORTED_API_VERSION` error code.

To identify requests made from old or unsupported API versions, use the [API Total Usage](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_eventlogfile_apitotalusage.htm) event type.
