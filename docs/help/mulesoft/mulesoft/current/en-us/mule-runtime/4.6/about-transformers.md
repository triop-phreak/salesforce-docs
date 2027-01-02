---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f7b50abcc25b8662e7734f4824e628184a3ab7a1712a8fe877185e8980f5d6bf
title: About Transformers (Deprecated)
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/mule-runtime/4.6/about-transformers.md
canonical_url: https://docs.mulesoft.com/mule-runtime/4.6/about-transformers
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 6b22307a4ff4eeef33d07cfc338f1d37486ccc2fc2019a1585270c0cc1a9e959
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.6"
latest: false
---
---
product: Mule Runtime
version: 4.6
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

[About the Transform Component](https://docs.mulesoft.com/mule-runtime/4.6/transform-component-about)
