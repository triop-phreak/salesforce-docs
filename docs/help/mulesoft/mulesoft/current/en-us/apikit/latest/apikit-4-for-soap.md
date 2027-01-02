---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: fb77cfac39144e2e32ed6f8f894ce288b2941937127f9ff3d278e030380e0783
title: APIkit for SOAP
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/apikit/latest/apikit-4-for-soap.md
canonical_url: https://docs.mulesoft.com/apikit/latest/apikit-4-for-soap
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 31a4034c018804dab5f9a49872c3e74ace4453770cebe534ba9a1946f926ae85
description: MuleSoft Documentation Site
products:
  - APIkit
release: 4.x
latest: true
---
---
product: APIkit
version: 4.x
is-latest-version: true
---

# APIkit for SOAP

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

APIkit for SOAP simplifies building and integrating SOAP-based web services by handling message
formats, headers, and WSDL binding against your existing SOAP endpoints. SOAP (Simple Object Access
Protocol) exchanges structured payloads between services. APIkit for SOAP keeps those payloads
aligned with your contracts. To learn more about automated configurations, data transformations, XML
1.0 defaults, and optional XML 1.1 C0 characters, see
[system property](https://docs.mulesoft.com/apikit/latest/apikit-for-soap-module-reference#apikit-for-soap-system-properties).

## Choose the APIkit for SOAP Module Version

Choose the APIkit for SOAP line that matches your Mule runtime, JDK, and CXF configuration. For
installation requirements, see
[Before You Begin Using APIkit for SOAP](https://docs.mulesoft.com/apikit/latest/apikit-4-soap-prerequisites-task).

> [!NOTE] APIkit for SOAP 1.6.5 through 1.6.10 are deprecated. Select a supported path:
>
> - Upgrade to APIkit for SOAP 3.0.0 when the project uses Mule runtime 4.9.11 or later and JDK 17.
>   Add Spring 7 as a shared library if the application uses `cxf.xml`.
>
> - Upgrade to APIkit for SOAP 2.x when the project uses that same platform and must keep Spring
>   bundled with the module.
>
> - Upgrade to APIkit for SOAP 1.7.0 when the project uses an earlier Mule runtime or JDK 8 or 11.

### APIkit for SOAP Versions

<table><colgroup><col> <col> <col> <col></colgroup><thead><tr><th>Line</th><th>Version</th><th>Minimum Platform</th><th>Use Cases</th></tr></thead><tbody><tr><td><div><div><p>Current major</p></div></div></td><td><div><div><p>3.0.0</p></div></div></td><td><div><div><p>JDK 17 only; Mule runtime 4.9.11 and later</p></div></div></td><td><div><div><p>You start a new SOAP API on current Mule and Java 17. This line supports Spring 7 and doesn’t bundle Spring. Add Spring 7 as a shared library to apply <code>cxf.xml</code>.</p></div></div></td></tr><tr><td><div><div><p>Supported major</p></div></div></td><td><div><div><p>2.x (2.0.0 and later)</p></div></div></td><td><div><div><p>JDK 17 only; Mule runtime 4.9.11 and later</p></div></div></td><td><div><div><p>You keep CXF customizations in <code>cxf.xml</code> without supplying Spring. This line still bundles Spring.</p></div></div></td></tr><tr><td><div><div><p>Legacy compatibility</p></div></div></td><td><div><div><p>1.7.0</p></div></div></td><td><div><div><p>JDK 8, 11, or 17; Mule runtime 4.1.x and later</p></div></div></td><td><div><div><p>You keep existing deployments on earlier Mule or Java stacks.</p></div></div></td></tr><tr><td><div><div><p>Deprecated</p></div></div></td><td><div><div><p>1.6.5 – 1.6.10</p></div></div></td><td><div><div><p>Deprecated releases.</p></div></div></td><td><div><div><p>Migrate to 1.7.0, 2.x, or 3.0.0 using the <a href="#choose-the-apikit-for-soap-module-version">version selection guide</a>.</p></div></div></td></tr></tbody></table>

## Supply Spring to Apply cxf.xml

APIkit for SOAP 3.0.0 supports Spring 7 and doesn’t bundle Spring. The module uses the Spring bus
when the application provides Spring 7. Otherwise, it uses the CXF bus, and a `cxf.xml` file in the
application isn’t applied.

Add Spring Framework 7 (`org.springframework:spring-context`) as a shared library when you upgrade
to 3.0.0 and the application relies on `cxf.xml`. For setup steps, see
[Configure Shared Libraries](https://docs.mulesoft.com/mule-runtime/latest/mmp-concept#configure-shared-libraries).

Applications that don’t use `cxf.xml` can run 3.0.0 without Spring. APIkit for SOAP 2.x still
bundles Spring, so `cxf.xml` continues to apply on that line without a shared library.

## APIkit for SOAP Features

- Streamlines SOAP API development, ensuring seamless integration with your existing SOAP
  infrastructure.

- Simplifies the handling of SOAP message formats and headers, so you can focus on the core logic of
  your APIs.

- Automates the binding to WSDL (Web Services Description Language), reducing manual configuration
  efforts and ensuring accuracy.

- Supports data transformations.

- Defines and exposes SOAP APIs with ease by emphasizing SOAP/WSDL contracts.

- Supports XML 1.0 characters by default. Supports XML 1.1 C0 characters through the
  [system property](https://docs.mulesoft.com/apikit/latest/apikit-for-soap-module-reference#apikit-for-soap-system-properties).

## See Also

- [Before You Begin Using APIkit for SOAP](https://docs.mulesoft.com/apikit/latest/apikit-4-soap-prerequisites-task)
