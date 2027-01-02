---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 77923bdcc7e12dbf6b4352602253a2d65fe910a5e8458888ff5b9229825a46c5
title: APIkit 4.0.1 Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/apikit/apikit-4.0.1-release-notes.md
canonical_url: https://docs.mulesoft.com/release-notes/apikit/apikit-4.0.1-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 48a9e14cecc71100fa46f11858f54b31cc51f735c903892f1bf242a29f35d79e
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# APIkit 4.0.1 Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

**March 20, 2018**

This release fixes an important issue related to the handling of Mule runtime exceptions by the
APIkit router.

The following behavior was fixed: the execution of the flow in the router might result in a
MuleException, a MuleRuntimeException, or an Exception. APIkit was only handling the first one by
rethrowing it. The others were wrapped in a DefaultMuleException, which is mapped to an UNKNOWN
error.

## Compatibility

- Mule Runtime 4.0.0+

- Anypoint Studio 7.0.2

## Fixed in this Release

- APIkit Router incorrectly wraps MuleRuntimeException. (APIKIT-1129)

## See Also

- [Known Issues](https://help.salesforce.com/s/issues)
