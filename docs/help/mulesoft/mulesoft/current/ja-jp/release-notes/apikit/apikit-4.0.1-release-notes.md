---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 01a49e72e95a6cd739a56dfc5b49aafdd4cdabd823cfe99a26781653c71667fb
title: APIkit 4.0.1 Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/apikit/apikit-4.0.1-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/apikit/apikit-4.0.1-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b36b1196881edd3b1567375e0b36fa2b15822351890306c4940fb2a5573cfaea
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# APIkit 4.0.1 Release Notes

**March 20, 2018**

This release fixes an important issue related to the handling of Mule runtime exceptions by the APIkit router.

The following behavior was fixed: the execution of the flow in the router might result in a MuleException, a MuleRuntimeException, or an Exception. APIkit was only handling the first one by rethrowing it. The others were wrapped in a DefaultMuleException, which is mapped to an UNKNOWN error.

## [](#compatibility)Compatibility

- Mule Runtime 4.0.0+
- Anypoint Studio 7.0.2

## [](#fixed-in-this-release)Fixed in this Release

- APIkit Router incorrectly wraps MuleRuntimeException. (APIKIT-1129)

## [](#see-also)See Also

- [Known Issues](https://help.salesforce.com/s/issues)