---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f067d35dcca2ddb849abfb7198ab2c0237f09c1ee7964253a69b3bb51a06ca99
title: APIkit Module 1.4.1 for Mule 4 Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/apikit/apikit-4.1.4.1-release-notes.md
canonical_url: https://docs.mulesoft.com/release-notes/apikit/apikit-4.1.4.1-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: cbeea60d00fe6967262e514d5e24befeef9cc745de7fd8a213e3ebf96abf74e9
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# APIkit Module 1.4.1 for Mule 4 Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

**December 22, 2020**

## What’s New

This release fixes bugs and updates dependencies.

## Compatibility

- Mule Runtime 4.1.5 and later

- Anypoint Studio 7.2.0 and later

## Dependencies

- Anypoint API Console 6.2.6

## Fixed issues

- Fixed an issue that prevented APIkit from correctly validating the `Accept` header and returning
  an appropriate HTTP code.

- Fixed an issue that caused APIkit to return a 405 "Method Not Allowed" status code instead of a
  404 status code.

## See Also

- [Known Issues](https://help.salesforce.com/s/issues)
