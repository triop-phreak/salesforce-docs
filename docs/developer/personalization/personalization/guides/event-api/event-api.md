---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d6306f356e4911e9c650e66060c430fe5a9f11157262b4a175f93303682aa90c
title: Marketing Cloud Personalization Event API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/guides/event-api/event-api.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/guide/event-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 868b84b632a6f7146277809d65a8f3634d808ef6bdc91c33756682d746cda0b4
products:
  - Salesforce Personalization
---
# Marketing Cloud Personalization Event API

The Marketing Cloud Personalization Event API allows sources to send event data to the Personalization platform to be processed in the event pipeline, which then returns Campaigns that can be served to the end user. The Event API also allows for authenticated requests, returning internal Campaign data.

**important:** Don’t use the Event API to handle mobile application events. The Personalization [Mobile SDK](https://developer.salesforce.com/docs/marketing/personalization/mobile-integration.md) has separate functionality used for mobile app event processing, with built-in features that are currently unavailable through the Event API.

## Event Options and Schemas

The event schema used to structure event data in the Personalization platform depends on the Salesforce Interactions SDK namespace you use. For more information about the event schemas and available event options in each namespace, see:

- [Interaction Event Options in the `SalesforceInteractions` Namespace](https://developer.salesforce.com/docs/marketing/personalization/guide/event-options-salesforceinteractions.md)
- [Event Options in the `Evergage` Namespace](https://developer.salesforce.com/docs/marketing/personalization/guide/event-options-evergage.md)

## Event API Specifications

For information about standard HTTP methods and JSON-formatted objects that you can use in the Sitemap and other event sources to interact with the Personalization platform, see [Event API Requests](https://developer.salesforce.com/docs/marketing/personalization/guide/event-api-requests.md).

## See Also

- [_Salesforce Help_: TLS Trust and Marketing Cloud Personalization](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_integration_tls_trust.htm)