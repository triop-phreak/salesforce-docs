---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 9d54492bfc6c2abdbc62a562305b66f1dd8a6717832577487b6c1833ef147755
title: About Transformers (Deprecated)
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/mule-runtime/latest/about-transformers.md
canonical_url: https://docs.mulesoft.com/mule-runtime/latest/about-transformers
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5a362e019b6e7bf69cd18f7fc251140157b3f4475a694639f985557202aa0a2a
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.13"
latest: true
---
---
product: Mule Runtime
version: 4.13
is-latest-version: true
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

[About the Transform Component](https://docs.mulesoft.com/mule-runtime/latest/transform-component-about)
