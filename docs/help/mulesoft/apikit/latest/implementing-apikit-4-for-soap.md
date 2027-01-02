---
product: APIkit
version: 4.x
is-latest-version: true
---

# Implementing a SOAP Interface

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Use Anypoint Studio and APIkit for SOAP to build a Mule integration that calls a remote SOAP service
and exposes it as part of your API surface. The walkthrough uses
[tshirt2.wsdl](_attachments/tshirt2.wsdl) so you map WSDL operations to flows and connect downstream
systems behind the SOAP contract.

Confirm that
[APIkit for SOAP 1.7.0, 2.x, or 3.0.0](apikit-4-for-soap#choose-the-apikit-for-soap-module-version)
matches your Mule runtime, JDK, and CXF configuration before you scaffold your project.

Start by [creating an APIkit for SOAP project](apikit-4-soap-project-task).

## See Also

- [APIkit for REST Module Reference](apikit-4-xml-reference)
