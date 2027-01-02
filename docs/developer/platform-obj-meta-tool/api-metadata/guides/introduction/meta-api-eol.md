---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d4c25ebc3532d93580bde22072e9e63ed3153fb511258cca97bf2ab2ab16dc3f
title: API End-of-Life Policy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/guides/introduction/meta-api-eol.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/guide/meta-api-eol.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4fdda68c115fe218e3908333a34be2bc88b4413eea60b1981a37e37dbce1ac3c
products:
  - Salesforce Platform
---

# API End-of-Life Policy

See which Metadata REST and SOAP API versions are supported, unsupported, or unavailable.

Salesforce is committed to supporting each API version for a minimum of 3 years from the date of first release. To improve the quality and performance of the API, versions that are over 3 years old sometimes are no longer supported.

Salesforce notifies customers who use an API version scheduled for deprecation at least 1 year before support for the version ends.

| Salesforce API Versions    | Version Support Status                                                                                            | Version Retirement Info                                                                                                        |
| -------------------------- | ----------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Versions 41.0 through 68.0 | Supported.                                                                                                        |                                                                                                                                |
| Versions 31.0 through 40.0 | <ul><li>Supported.</li><li>Deprecated and unsupported from Summer ’27.</li><li>Retired from Summer ’28.</li></ul> | [Salesforce Platform API Versions 31.0 through 40.0 Retirement](https://help.salesforce.com/s/articleView?id=005321531&type=1) |
| Versions 21.0 through 30.0 | As of Summer ’25, these versions are retired and unavailable.                                                     | [Salesforce Platform API Versions 21.0 through 30.0 Retirement](https://help.salesforce.com/s/articleView?id=000389618&type=1) |
| Versions 7.0 through 20.0  | As of Summer ’22, these versions are retired and unavailable.                                                     | [Salesforce Platform API Versions 7.0 through 20.0 Retirement](https://help.salesforce.com/s/articleView?id=000380623&type=1)  |

If you request any resource or use an operation from a retired API version, REST API returns the `410:GONE` error code.

If you request any resource or use an operation from a retired API version, SOAP API returns `500:UNSUPPORTED_API_VERSION` error code.

To identify requests made from old or unsupported API versions, use the [API Total Usage](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_eventlogfile_apitotalusage.htm) event type.
