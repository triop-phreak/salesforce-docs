---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: be85fcef698d710992a39af77ee03954b3f9ebaad1c8ccfb2f5fd36aa7bfb300
title: Phone Contact Search
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-pt-dev-guide/guides/voice-pt/voice-pt-phone-contact-search.md
canonical_url: https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-phone-contact-search.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3ff83594cc054727c987f8bf1c92df4fefa4c518d23f40bf32ec1f873cb73d31
products:
  - Service Cloud Voice
---

# Phone Contact Search

When a rep adds a participant to a call, Salesforce provides a UI to search for transfer destinations.

![Phone contact search](https://developer.salesforce.com/media/voice-pt-dev-guide/voice_pt_phone_contact_search.png)

The contacts are returned from the vendor when implementing `getPhoneContacts()`.

The API supports a long list of contacts, enabling reps to search for contacts that they want to transfer to.

## Search and Pagination

`getPhoneContacts()` is called by Salesforce with a filter argument. The filter object has the keys `contains`, `limit`, and `offset`. `limit` is a constant set to 50 and `offset` is calculated by the UI.

If the vendor supports contact search (by specifying `AgentConfigResult.hasContactSearch` as `true`), the following events occur.

- When the transfer UI is shown, `getPhoneContacts({limit: 50})` is called and the vendor can return the most recent 50 items.
- With every search or filtering request, Salesforce calls `getPhoneContacts({contains: string, limit: 50, offset: number })`.
- When scrolling down (“progressive loading”), Salesforce calls `getPhoneContacts({contains: string, filter: string, limit: 50, offset: calculated})`.

Example scenarios:

- At initialization time: `getPhoneContacts({limit: 50}) → [a1,b2... x50]` (most recent contacts)
- When searching for "xyz": `getPhoneContacts({contains: "xyz", limit: 50, offset: 0}) → [xyz1,xyz2... xyz50]`
- When scrolling down: `getPhoneContacts({contains: "xyz", offset: 50, limit: 50}) → [xyz51,xyz52... xyz100]`

## Pseudo Contact Search

A new capability called `hasContactSearch` is available. When the vendor doesn’t implement contact search, the capability is set to `false` or undefined. If the capability is `false` or undefined, Salesforce gets all phone contacts (up to 1000) and stores them in memory. Then, for every scroll or search, Salesforce does a “pseudo search,” or a simple filtering, and shows the data that matches the filter. `getPhoneContacts()` is called one time. Pagination is not supported beyond 1000 records when `hasContactSearch` is disabled.

## Unified Routing for Salesforce Voice with Partner Telephony

The `hasContactSearch` capability is ignored for Unified Routing with Partner Telephony. Salesforce always provides contact search from memory. Vendors should supply only the external contacts. Salesforce fetches agent, flow, and queue information directly and ignores any non-phone contacts. Salesforce can display up to a maximum of 1000 contacts. If a vendor provides more, the other contacts will be ignored, and pagination won't be supported.

**See Also**

- [_Service Cloud Connector API Reference_](https://developer.salesforce.com/docs/service/service-connector-api/overview)
