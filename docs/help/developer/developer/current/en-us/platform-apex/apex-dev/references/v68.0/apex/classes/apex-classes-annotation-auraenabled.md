---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ed916151ab7ee696d93763de7592651cc5084e3060fe911136e29d9ec8b0d8eb
title: AuraEnabled Annotation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/classes/apex-classes-annotation-auraenabled.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-annotation-auraenabled.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b2031c501f76e74a2e91914bfc4c06264be0e2445501a32791417a4a7729e02f
products:
  - Salesforce Platform
---

# AuraEnabled Annotation

The `@AuraEnabled` annotation enables client-side and server-side access to an Apex controller method. Providing this annotation makes your methods available to your Lightning components (both Lightning web components and Aura components). Only methods with this annotation are exposed.

In API version 44.0 and later, you can improve runtime performance by caching method results on the client by using the annotation `@AuraEnabled(cacheable=true)`. You can cache method results only for methods that retrieve data but don’t modify it. Using this annotation eliminates the need to call `setStorable()` in JavaScript code on every action that calls the Apex method.

In API version 55.0 and later, you can use the annotation `@AuraEnabled(cacheable=true scope='global')` to enable Apex methods to be cached in a global cache.

For more information, see [Lightning Aura Components Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/) and [Lightning Web Components Developer Guide](https://developer.salesforce.com/docs/component-library/documentation/lwc).

## Versioned Behavior Changes

In API version 55.0 and later, overloads aren’t allowed on methods annotated with `@AuraEnabled`.
