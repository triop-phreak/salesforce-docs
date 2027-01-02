---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 5b49fc1085093f830e4f6bb9fe969d227cbd3bb3306a01d603c8f2b192044ece
title: About Transformers (Deprecated)
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/mule-runtime/4.3/about-transformers.md
canonical_url: https://docs.mulesoft.com/mule-runtime/4.3/about-transformers
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 079b45049559bbd8a1d6ee45dce83aa47fca68b241a0e60248b6bcae6cdb0167
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.3"
latest: false
---
---
product: Mule Runtime
version: 4.3
---

# About Transformers (Deprecated)

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Transformers, such as Object to XML and Object to String, are deprecated data transformation
components that are distinct from the Transform component.

In this release, you should use DataWeave expressions in the Transform component to perform data
transformations instead of relying the deprecated components.

Note that transformers are only available through the Compatibility module (available starting in
Mule version 4.1).

## See Also

[About the Transform Component](https://docs.mulesoft.com/mule-runtime/4.3/transform-component-about)
