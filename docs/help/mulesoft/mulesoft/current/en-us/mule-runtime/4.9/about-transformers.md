---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3ede20f507326adca67ac527554d5a37dc5d9f3410677a35cdc220db03cffae4
title: About Transformers (Deprecated)
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/mule-runtime/4.9/about-transformers.md
canonical_url: https://docs.mulesoft.com/mule-runtime/4.9/about-transformers
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9b48655f4e9bc7dc7c16a3f331f09073f4fbc2b76612286b432194b5a4b9a918
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.9"
latest: false
---
---
product: Mule Runtime
version: 4.9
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

[About the Transform Component](https://docs.mulesoft.com/mule-runtime/4.9/transform-component-about)
