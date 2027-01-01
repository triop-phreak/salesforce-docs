---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8b8b080d9fa30b2c9b077dd1f52d5ab79302f553b6109513c7b6a05c4347b5d5
title: API End-of-Life Policy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/connect-rest/user-interface/guides/user-interface/get-started/user-interface-eol.md
canonical_url: https://developer.salesforce.com/docs/platform/user-interface/guide/user-interface-eol.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dc823d0fa43e9fe608908c55ca3762bc53735d68e01ccd1fbe4300694060587c
products:
  - Salesforce Platform
---

# API End-of-Life Policy

Salesforce is committed to supporting each API version for a minimum of three years from the date of first release. In order to mature and improve the quality and performance of the API, versions that are more than three years old sometimes are no longer supported.

Salesforce notifies customers who use an API version scheduled for deprecation at least one year before support for the version ends.

| Salesforce API Versions             | Version Support Status                                        | Version Retirement Info                                                                                                        |
| ----------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Versions 31.0 through 69.0                                                | Supported.                                                                                                                     | [Salesforce Platform API Versions 31.0 through 40.0 Retirement](https://help.salesforce.com/s/articleView?id=005321531&type=1)   |
| Versions 21.0 through 30.0          | As of Summer ’25, these versions are retired and unavailable. | [Salesforce Platform API Versions 21.0 through 30.0 Retirement](https://help.salesforce.com/s/articleView?id=000389618&type=1) |
| Versions 7.0 through 20.0           | As of Summer ’22, these versions are retired and unavailable. | [Salesforce Platform API Versions 7.0 through 20.0 Retirement](https://help.salesforce.com/s/articleView?id=000380623&type=1)  |

If you request any resource or use an operation from a retired API version, REST API returns the `410:GONE` error code.

To identify requests made from old or unsupported API versions, use the free [API Total Usage](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_eventlogfile_apitotalusage.htm) event type.
