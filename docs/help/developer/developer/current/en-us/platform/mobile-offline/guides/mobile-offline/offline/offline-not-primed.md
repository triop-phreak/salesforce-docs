---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2ae99bdd84d973970637a30974fe85a96f45632a80ade39ff7624ea3a95f6e9b
title: What Happens When Something Isn’t Primed (Preloaded)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/offline/offline-not-primed.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/offline-not-primed.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 821b6edc578c868423801ec7815e34535f0d9ace2ccf95ec4b00cb9f41bd6405
products:
  - Mobile App
---

# What Happens When Something Isn’t Primed (Preloaded)

Priming for offline use is a “best effort” mechanism. Salesforce mobile apps are resilient in situations where resources are required by a mobile client but weren’t primed.

- If the client is online, missing data and metadata resources are loaded when needed. There’s a minor performance impact due to the extra network requests.
- If the client is offline, then missing data and metadata can’t be retrieved. The Lightning Web Components framework, and the Salesforce mobile app it’s running within, handle this situation with either a status display or an error message, depending on what wasn’t primed before going offline. Specific behavior is dependent on the component and how it’s implemented.
