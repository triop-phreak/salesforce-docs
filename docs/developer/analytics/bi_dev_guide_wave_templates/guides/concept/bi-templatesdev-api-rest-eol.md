---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c84263b6cd4bc265eb4c647ad32e2d132b9cfefbe09d187e0bd2cf825cb2e117
title: API End-of-Life Policy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_wave_templates/guides/concept/bi-templatesdev-api-rest-eol.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-wave-templates/guide/bi-templatesdev-api-rest-eol.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ca111ca605899bcc5dad25034737290a48b1c6b2e5b7829119a35a1bd57abe35
products:
  - CRM Analytics
---

# API End-of-Life Policy

Salesforce is committed to supporting each API version for a minimum of three years from the date of first release. In order to mature and improve the quality and performance of the API, versions that are more than three years old might cease to be supported.

When an API version is to be deprecated, advance notice is given at least one year before support ends. Salesforce will directly notify customers using API versions planned for deprecation.

| Salesforce API Versions                                    | Version Support Status                                        | Version Retirement Info                                                                                                        |
| ---------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Versions 31.0 through 66.0 | Supported.                                                    |                                                                                                                                |
| Versions 21.0 through 30.0                                 | As of Summer ’25, these versions are retired and unavailable. | [Salesforce Platform API Versions 21.0 through 30.0 Retirement](https://help.salesforce.com/s/articleView?id=000389618&type=1) |
| Versions 7.0 through 20.0                                  | As of Summer ’22, these versions are retired and unavailable. | [Salesforce Platform API Versions 7.0 through 20.0 Retirement](https://help.salesforce.com/s/articleView?id=000380623&type=1)  |

If you request any resource or use an operation from a retired API version, REST API returns `410:GONE` error code.

To identify requests made from old or unsupported API versions of REST API, access the free API Total Usage event type.
