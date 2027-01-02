---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: beb55e76b18d39bcb5f4ee59cb3b57762d7720e8901029390efa9e720fad69f3
title: APIkit for SOAP 1.5.1 Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/apikit/apikit-for-soap-1.5.1.md
canonical_url: https://docs.mulesoft.com/release-notes/apikit/apikit-for-soap-1.5.1
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ecff7402493f3f152168d848aa63638fb4236402e7e486f117ff9ae246fe7a01
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# APIkit for SOAP 1.5.1 Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## July 24, 2024

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime</p></td><td><p>4.1.2 and later</p></td></tr><tr><td><p>Anypoint Studio</p></td><td><p>7.2.0 and later</p></td></tr><tr><td><p>SOAP</p></td><td><p>1.1 and 1.2</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>APIkit for SOAP now successfully deploys to CloudHub with JDK 17 when built using Maven.</p></td><td><p>W-16270022</p></td></tr></tbody></table>

### Known Issues

<table><colgroup><col> <col> <col></colgroup><tbody><tr><td><p>Known Issue</p></td><td><p>Workaround</p></td><td><p>ID</p></td></tr><tr><td><p>APIkit for SOAP loses payload and variables with some flow errors.</p></td><td><p>Rebuild the fault payload within the main error handler.</p></td><td><p>W-10647938</p></td></tr></tbody></table>

## See Also

- [APIkit for SOAP](https://docs.mulesoft.com/apikit/latest/apikit-4-for-soap)

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)
