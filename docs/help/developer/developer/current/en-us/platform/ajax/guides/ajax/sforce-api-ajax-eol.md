---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6a36c49aa7b51688588b0f3c9b214c065fa18f6374c687a0d13a1192b6cacac8
title: SOAP (AJAX) API End-of-Life Policy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/ajax/guides/ajax/sforce-api-ajax-eol.md
canonical_url: https://developer.salesforce.com/docs/platform/ajax/guide/sforce-api-ajax-eol.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5dec80228143a9222401774f355545d47ec11cf4414db14545018f9e54377a0a
products:
  - Salesforce Platform
---

# SOAP (AJAX) API End-of-Life Policy

See which SOAP API versions are supported, unsupported, or unavailable.

**note:** The SOAP API `login()` call is scheduled for retirement in Summer ’27. In API version 65.0 and later, the AJAX Toolkit doesn't support `login()`. Use `sforce.connection.init()` with an OAuth access token instead. See [Connecting to the API](https://developer.salesforce.com/docs/platform/ajax/guide/sforce-api-ajax-connecting.md).

Salesforce is committed to supporting each API version for a minimum of 3 years from the date of first release. To improve the quality and performance of the API, versions that are over 3 years old sometimes are no longer supported.

Salesforce notifies customers who use an API version scheduled for deprecation at least 1 year before support for the version ends.

| Salesforce API Versions                                    | Version Support Status                                        | Version Retirement Info                                                                                                        |
| ---------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Versions 31.0 through 68.0 | Supported.                                                    |                                                                                                                                |
| Versions 21.0 through 30.0                                 | As of Summer ’25, these versions are retired and unavailable. | [Salesforce Platform API Versions 21.0 through 30.0 Retirement](https://help.salesforce.com/s/articleView?id=000389618&type=1) |
| Versions 7.0 through 20.0                                  | As of Summer ’22, these versions are retired and unavailable. | [Salesforce Platform API Versions 7.0 through 20.0 Retirement](https://help.salesforce.com/s/articleView?id=000380623&type=1)  |

If you request any resource or use an operation from a retired API version, SOAP API returns `500:UNSUPPORTED_API_VERSION` error code.

To identify requests made from old or unsupported API versions, use the [API Total Usage](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_eventlogfile_apitotalusage.htm) event type.
