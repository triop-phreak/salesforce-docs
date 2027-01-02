---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 65b988fbec4a50e37fa8996eab7a7fe25a7fc7b68dd8b83d387102c9fbcea2c0
title: "Relationships: Combine Relationships to Reduce Performance Impact"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/constraint-modeling-language/cml-best-practice-combine-relationships.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-best-practice-combine-relationships.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a0736ca5ca767d4b4982a8291e0c7607d63e368039f91f5694b910e81a827b72
products:
  - Revenue Cloud
---

# Relationships: Combine Relationships to Reduce Performance Impact

Creating multiple relationships on a type can impact performance. When possible, combine relationships to improve performance.

Creating multiple relationships on a type can impact performance. When possible, combine relationships to improve performance.

When possible, avoid this example, which includes separate relationships for Mouse and Keyboard, two accessories in a product bundle:


```nolang
relation mouse : Mouse;
relation keyboard : Keyboard;
```

Follow this example, which uses one relationship for Accessories, which can include Mouse, Keyboard, and other accessories.


```nolang
relation accessories : Accessories;
```

