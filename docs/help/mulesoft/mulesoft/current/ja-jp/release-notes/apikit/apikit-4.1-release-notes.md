---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 59835bbc421196bac6dda472dbfecf17666426d28ef1da356a0c52534e41e063
title: APIkit Mule4-1.1.0 Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/apikit/apikit-4.1-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/apikit/apikit-4.1-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 020f539be01596c262f75c702dd92cb1032ca62486f241c80eabfa6782326c0c
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# APIkit Mule4-1.1.0 Release Notes

**January 19, 2018**

## [](#whats-new)What’s New

APIkit for SOAP

## [](#compatibility)Compatibility

- Mule Runtime 4.1.0
- Anypoint Studio 7.1.0
- Java Parser RAML 1.0 v1.0.17
- Java Parser RAML 0.8 v0.8.21
- API Console 4.2.0

## [](#fixed-in-the-release)Fixed in the Release

- APIkit config does not resolve RAMLs defined as a URL. (APIKIT-1091)
- Field localAddress added to APIkit metadata. (APIKIT-1107)
- Resolve {version} at resource level. (APIKIT-754)
- Implement a custom ResourceLoader to manage Exchange Modules. (APIKIT-1099)
- If query param starts with asterisk, surround it with quotes when validating. (APIKIT-1013)
- API Console does not work with XML schema. (APIKIT-1131)
- Performance overhead using APIkit router. (APIKIT-1146)

## [](#see-also)See Also

- [Known Issues](https://help.salesforce.com/s/issues)