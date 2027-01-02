---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 95b8d504174c8ac49fbc2152316087528b116118c4a1eee3acd9cacf415ac728
title: APIkit Module 1.3.14 for Mule 4 Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/apikit/apikit-4.1.3.14-release-notes.md
canonical_url: https://docs.mulesoft.com/release-notes/apikit/apikit-4.1.3.14-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: af1c682ca9dc01580c2ff441fdd5bdd3838230b52ebfa06b1bcaff99da7b0e3f
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# APIkit Module 1.3.14 for Mule 4 Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

**August 11, 2020**

## What’s New

This release is focused on bug fixes.

## Compatibility

- Mule Runtime 4.1.5 and later

- Anypoint Studio 7.2.0 and later

## Fixed issues

- Fixed an issue in which the APIKit router failed when both the space(`%20`) and colon(`:`)
  characters value existed in the URI parameter.

- Fixed an issue in which an APIkit project built from a RAML specification gets a
  `500 Server Error` reponse from a POST method instead of the expected `405 method not allowed`
  response.

- Fixed issue in which APIkit returned `No enum constant org.mule.apikit.model.ActionType.LINK`
  instead of `Method not allowed`.

- Fixed issue in which Mule 4 API Console still pointed to `localhost`.

- Fixed `AMF-SCHEDULER` issue during CloudHub deployments.

## See Also

- [Known Issues](https://help.salesforce.com/s/issues)
