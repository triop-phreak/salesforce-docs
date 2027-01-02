---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 18e78717a20154d4b735ce7778dbf2d1ee578056089e6fae53c49f2cf33f212d
title: APIkit for SOAP 1.1.3 Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/apikit/apikit-for-soap-1.1.3.md
canonical_url: https://docs.mulesoft.com/release-notes/apikit/apikit-for-soap-1.1.3
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b8f531eea12a370869f588c7c014731f87ed747ee7092435e48dcbb5f4a99ca0
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# APIkit for SOAP 1.1.3 Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

**July 24, 2018**

This version of APIkit for SOAP includes bug fixes.

For Anypoint Studio, this version is distributed as Anypoint APIkit SOAP Extension 1.1.3.

## Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule Runtime</p></td><td><p>4.1.0 and later</p></td></tr><tr><td><p>Anypoint Studio</p></td><td><p>7.1.0 and later</p></td></tr><tr><td><p>SOAP</p></td><td><p>1.1 and 1.2</p></td></tr></tbody></table>

## Fixed in This Release

- Use currentThread().classloader to load WSDL.

- WSDL and xsd resources are now included in mule-artifact.json.

- Backport: APIKIT For SOAP is not routing to the correct flow when no soapAction defined.

- Scaffolder does not load the full WSDL definition with references.

- Upgrade WSDLParser version in SOAPKIT for M4.

- Failed to deploy artifact `[soap-exp-api]` when creating a Mule application based on WSDL.

- Referenced WSDL and XSD are not copied to `/api` during scaffolding.

## See Also

- [MuleSoft Trailblazer Community](https://trailhead.salesforce.com/trailblazer-community/neighborhoods/mulesoft)

- [Known Issues](https://help.salesforce.com/s/issues)
