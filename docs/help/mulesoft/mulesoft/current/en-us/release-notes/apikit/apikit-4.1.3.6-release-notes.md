---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d14c493a008dff1c4a3feb483d838452a25724bd65a3c523c979881688963d75
title: APIkit Module 1.3.6 for Mule 4 Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/apikit/apikit-4.1.3.6-release-notes.md
canonical_url: https://docs.mulesoft.com/release-notes/apikit/apikit-4.1.3.6-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 8c2ee63bdff524064d914373def86754262b7297c8312833b27f9fa9163380f7
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# APIkit Module 1.3.6 for Mule 4 Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

**September 2, 2019**

## What’s New

You can now fully disable the APIKit console by setting `apikit.console.disabled` system property to
`true`.

## Compatibility

- Mule Runtime 4.1.2 and later

- Anypoint Studio 7.2.0 and later

## Fixed Issues

- Fixed issue where the `MessageProcessor` subflow exceptions are not correctly propagated to the
  APIkit main flow.

- Fixed issue where APIkit AMF validation is only reporting the first error.

- Fixed issue with RAML 0.8 in Windows machines.

## See Also

- [Known Issues](https://help.salesforce.com/s/issues)
