---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 87facf96fd53986a39f97523e1982079b70bf76a5abff838710e61b9cdaeb185
title: APIkit Module 1.3.13 for Mule 4 Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/apikit/apikit-4.1.3.13-release-notes.md
canonical_url: https://docs.mulesoft.com/release-notes/apikit/apikit-4.1.3.13-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d2cddaa76130f5f3c2f0d30c79bd8a345d06710b463495b1833311fcc1343d93
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# APIkit Module 1.3.13 for Mule 4 Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

**July 2, 2020**

## What’s New

- APIKit can now resolve parameter validation with leading zeros.

- Introduced clearer error messages for parsing OAS 3.0 specifications.

- Anypoint API console v6.0.61.

## Compatibility

- Mule Runtime 4.1.3 and later.

- Anypoint Studio 7.2.0 and later.

## Fixed issues

- Fixed issue in which a long URI parameter with leading zeros was not being validated by APIKit.

- APIKit with AMF parser no longer returns a wrong position and column number when a payload doesn’t
  match the RAML pattern.

- Remove local packages that are exported by the runtime.

## See Also

- [Known Issues](https://help.salesforce.com/s/issues)
