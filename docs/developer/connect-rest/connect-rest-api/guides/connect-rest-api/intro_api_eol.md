---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6401fce563cf63ff4d65685152134c066186c22e59ac16db09d2f55ae8e40776
title: API End-of-Life Policy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/connect-rest/connect-rest-api/guides/connect-rest-api/intro_api_eol.md
canonical_url: https://developer.salesforce.com/docs/platform/connect-rest-api/guide/intro_api_eol.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8669d57a4107feb6e74f986fa76813cad1b57f44a615389d883b7c584a4e5a44
products:
  - Salesforce Platform
---
# API End-of-Life Policy

Salesforce is committed to supporting each API version for a minimum of three years from the date of first release. To mature and improve the quality and performance of the API, Salesforce sometimes ends support for versions that are more than three years old.

Salesforce notifies customers who use an API version scheduled for deprecation at least one year before support for the version ends.

| Salesforce API Versions                   | Version Support Status                                        | Version Retirement Info                                                                                                        |
| ----------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Versions 41.0 through 69.0 | Supported.                                                    |                                                                                                                                |
| Versions 31.0 through 40.0                | Supported.                                                    | [Salesforce Platform API Versions 31.0 through 40.0 Retirement](https://help.salesforce.com/s/articleView?id=005321531&type=1) |
| Versions 21.0 through 30.0                | As of Summer ’25, these versions are retired and unavailable. | [Salesforce Platform API Versions 21.0 through 30.0 Retirement](https://help.salesforce.com/s/articleView?id=000389618&type=1) |
| Versions 7.0 through 20.0                 | As of Summer ’22, these versions are retired and unavailable. | [Salesforce Platform API Versions 7.0 through 20.0 Retirement](https://help.salesforce.com/s/articleView?id=000380623&type=1)  |

If you request any resource or use an operation from a retired API version, REST API returns the `410:GONE` error code.

To identify requests made from old or unsupported API versions, use the free [API Total Usage](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_eventlogfile_apitotalusage.htm) event type.
