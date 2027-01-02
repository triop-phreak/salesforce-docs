---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6910643f003e32771dc14a02106ca512b61bbd5803ea70673e8b32db43000dd9
title: APIkit Module 1.3.19 for Mule 4 Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/apikit/apikit-4.1.3.19-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/apikit/apikit-4.1.3.19-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: cddd42054542a826ad7d4c4a75899f89f33de47f7fea3a55d4e2ed1902e6c525
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# APIkit Module 1.3.19 for Mule 4 Release Notes

**January 28, 2021**

## [](#whats-new)What’s New

This release fixes bugs.

## [](#compatibility)Compatibility

- Mule Runtime 4.1.5 and later
- Anypoint Studio 7.2.0 and later

## [](#dependencies)Dependencies

- Anypoint API Console 6.2.6

## [](#fixed-issues)Fixed issues

- Fixed an issue where APIKit not validating 'Accept' header correctly and returning an appropriate http code.
- Fixed an issue where APIKit returns 405 Method Not Allowed instead of 404.
- Fixed an issue where APIKit not able to parse base URI when HTTP Listener path contains a URI Params.
- Fixed an issue where APIKit no longer accepts query parameters of type "any".
- Fixed APIKit heap memory leak in cache.
- Fixed ConcurrentModificationException thrown by APIKIT validating query parameters.

## [](#see-also)See Also

- [Known Issues](https://help.salesforce.com/s/issues)