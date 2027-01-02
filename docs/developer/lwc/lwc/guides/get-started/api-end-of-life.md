---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2ace19b64170cbc961f75fc0b59ea4dba6944e2cf67cf150c372b8920535fc01
title: API End-of-Life Policy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/get-started/api-end-of-life.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/api-end-of-life.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 30c55241483988c70099e12fe687494d0bca5ae665b9c2aac0c009dc5d1b4c95
products:
  - Salesforce Platform
---
# API End-of-Life Policy

Salesforce is committed to supporting each API version for a minimum of 3 years from the date of first release. To mature and improve the quality and performance of the API, versions that are over 3 years old may be deprecated or retired.

Salesforce notifies customers who use an API version scheduled for deprecation at least 1 year before support for the version ends.

Lightning Web Components (LWC) was generally available in Spring '19 and is supported in Salesforce API version 45.0 and later.

Custom components can use [wire adapters](https://developer.salesforce.com/docs/platform/lwc/data/data-wire-service.md) to make calls to Salesforce APIs like Connect REST API and UI API. Review the API End-Of-Life Policy in the corresponding developer guides.

If you request any resource or use an operation from a retired API version, REST API returns the `410:GONE` error code.

To identify requests made from old or unsupported API versions, use the free [API Total Usage](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_eventlogfile_apitotalusage.htm) event type.

**See Also**

- [LWC API Versioning](https://developer.salesforce.com/docs/platform/lwc/guide/get-started-api-versioning.md)
