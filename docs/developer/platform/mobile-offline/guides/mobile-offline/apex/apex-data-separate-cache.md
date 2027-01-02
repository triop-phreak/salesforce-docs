---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b23ac4c13470a41d55df028b071ecf68fc18a29582e63e6e11a130a4900e012e
title: Apex Results Are Separate from Other Primed Data
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/apex/apex-data-separate-cache.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/apex-data-separate-cache.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 455506f7d1908393ecb8916f6108ea759fce8972bffda5adbd82c4334185e6b2
products:
  - Mobile App
---

# Apex Results Are Separate from Other Primed Data

Apex results are saved in the durable store **separately** from data stored by built-in components, modules, and wires that use Lightning Data Service (LDS) to access data.

This is because Apex methods return arbitrary data, as an opaque data blob, rather than returning typed records in expected formats.

![Apex results data is cached separately from LDS data](https://developer.salesforce.com/media/mobile-offline/lds_apex_separate_caches.png)

Data that’s loaded during priming activities, or that’s loaded using base components, wire adapters, and other built-in features of Lightning web components, is stored in one consolidated cache. In an offline-enabled mobile app, it’s also saved to the durable store for offline use. As you load new data, it’s merged into the local store of cached data. This merging includes updating existing items with changes loaded from Salesforce.

The mechanism that makes this possible is Lightning Data Service, or LDS. LDS results include metadata about the returned results. This metadata, sometimes referred to as ObjectInfo, allows LDS to treat the results as real Salesforce objects.

Apex requests are different. While Apex methods _can_ return nothing more than records, there’s nothing that _ensures_ this. Apex requests can return arbitrary data, in any format you build in your Apex code. As a result, Apex methods don’t return ObjectInfos for the data contained in the response. And without the ObjectInfos for the results, there’s no way to treat those results as Salesforce records—and therefore no way to merge them in with records saved locally by LDS.

To simplify the actual implementations, think of LDS results as being records that are indexed by record ID, with each record stored in a separate representation of a Salesforce object. In contrast, Apex results are stored as one big opaque blob per request, indexed on the request URL, including parameters.

While _you_ can interpret structured data inside that opaque blob, LDS and the LWC framework can’t. If you load the same records with LDS and Apex, those records are stored _separately,_ as duplicates. Updates to one copy don’t affect the other, unless you fire the Apex request again (to load changes performed via LDS), or tell the framework to reload stale LDS data (to load changes performed via Apex).

This poses a challenge for implementing features that use both the built-in data access features of Lightning Web Components and the fully customizable logic of Apex. Our advice is to use the Lightning base components whenever possible, then use LDS wire adapters, and then if necessary, use Apex. An extensive discussion of this tiered strategy can be found in [Data Guidelines](https://developer.salesforce.com/docs/component-library/documentation/en/lwc/lwc.data_guidelines) in the _Lightning Web Components Developer Guide_.

**note:** We recognize that LDS and built in components don’t cover every use case, and that there’s _always_ a place for custom logic performed on the server, especially for transactional operations. We intend to improve the capabilities of LDS over time, including adding advanced capabilities for complex queries and other operations. We advise planning your use of Apex in such a way that you can refactor your data access logic to adopt new LDS features as they become available.

**See Also**

- [_Lightning Web Components Developer Guide:_ Data Guidelines](https://developer.salesforce.com/docs/platform/lwc/guide/data-guidelines.html)
- [_Lightning Web Components Developer Guide:_ Client-Side Caching of Apex Method Results](https://developer.salesforce.com/docs/platform/lwc/guide/apex-result-caching.html)
