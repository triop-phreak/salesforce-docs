---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0d5d2145fa745b2a87fc4a027dc17ab4db6034367f6d1b18af904dee979fef36
title: API End-of-Life Policy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/connect-rest/data-prep-recipe/guides/crm-analytics/concept/bi-rest-api-rest-eol.md
canonical_url: https://developer.salesforce.com/docs/platform/data-prep-recipe/guide/bi-rest-api-rest-eol.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3dddaba5e4cdfcec9a170beeab1ac203ccaadf55950a99b85a4d5c4b4a2b26ad
products:
  - CRM Analytics
---



# API End-of-Life Policy

Salesforce is committed to supporting each API version for a minimum of three years from the date of first release. In order to mature and improve the quality and performance of the API, versions that are more than three years old might cease to be supported.

When an API version is to be deprecated, advance notice is given at least one year before support ends. Salesforce will directly notify customers using API versions planned for deprecation.



| Salesforce API Versions                                    | Version Support Status                                        | Version Retirement Info                                                                                                        |
| ---------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Versions 31.0 through 68.0 | Supported.                                                    |                                                                                                                                |
| Versions 21.0 through 30.0                                 | As of Summer ’25, these versions are retired and unavailable. | [Salesforce Platform API Versions 21.0 through 30.0 Retirement](https://help.salesforce.com/s/articleView?id=000389618&type=1) |
| Versions 7.0 through 20.0                                  | As of Summer ’22, these versions are retired and unavailable. | [Salesforce Platform API Versions 7.0 through 20.0 Retirement](https://help.salesforce.com/s/articleView?id=000380623&type=1)  |

If you request any resource or use an operation from a retired API version, REST API returns `410:GONE` error code.

To identify requests made from old or unsupported API versions of REST API, access the free [API Total Usage](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_eventlogfile_apitotalusage.htm) event type.
