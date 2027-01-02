---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 91781a18bb747eebb1ad876d95442fe2af47b39911fac872bc0f25fc22d3f75b
title: About Transformers (Deprecated)
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/mule-runtime/4.12/about-transformers.md
canonical_url: https://docs.mulesoft.com/mule-runtime/4.12/about-transformers
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 28927fce61a90820e449b3366c1ac85117ac16897b4ad9602539ba14df59630e
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.12"
latest: false
---
---
product: Mule Runtime
version: 4.12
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

[About the Transform Component](https://docs.mulesoft.com/mule-runtime/4.12/transform-component-about)
