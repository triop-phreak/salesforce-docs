---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9e4eed201573620a38ac4f2b0410c8ed9a4daee317bf985dd03798980c3d8b79
title: Enable Caching of Apex Results
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/apex/apex-enable-caching-of-results.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/apex-enable-caching-of-results.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5b77f0e04320f405c71916565cc0cc5d092c91385311403a0fae2ad9e1aa2ce6
products:
  - Mobile App
---

# Enable Caching of Apex Results

To allow results of Apex calls to be saved for offline use, enable caching on Apex methods used in your offline-enabled mobile apps.

Annotate the Apex method with `@AuraEnabled(cacheable=true)`, which caches the method results on the client. When you set `cacheable=true`, a method must only retrieve data, it can’t mutate (change) data.

- Apex methods used in reactive wires **must** be annotated with `@AuraEnabled(cacheable=true)`, whether you intend to use the results offline or not.
- Apex methods called imperatively only need to be annotated with `@AuraEnabled(cacheable=true)` if you want the results to be available offline.

Additional details of Apex method caching behavior and managing cached results can be found in the _Lightning Web Components Developer Guide_.

**See Also**

- [_Lightning Web Components Developer Guide:_ Client-Side Caching of Apex Method Results](https://developer.salesforce.com/docs/platform/lwc/guide/apex-result-caching.html)
