---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7f5358a2007fcb7e287628c39aafa280a56bac3466c5f1463581163a8118a49d
title: Before You Begin Using APIkit for SOAP
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/apikit/latest/apikit-4-soap-prerequisites-task.md
canonical_url: https://docs.mulesoft.com/apikit/latest/apikit-4-soap-prerequisites-task
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a3bf358c84fac67b7e04f12236520d5f9857f3e6de4381857cc9c213c6ab86b0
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

# Before You Begin Using APIkit for SOAP

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Prepare your workstation and assets before you build a WSDL-based API with APIkit for SOAP. You need
supported Anypoint Studio and Mule runtime versions, the APIkit for SOAP component, a SOAP test
client, and a WSDL file such as the sample used in the SOAP tutorials.

## Select Your APIkit for SOAP Module Version

Your Mule runtime and JDK determine which APIkit for SOAP dependency to use. Read
[Choose the APIkit for SOAP module version](https://docs.mulesoft.com/apikit/latest/apikit-4-for-soap#choose-the-apikit-for-soap-module-version)
first, then align your project dependency with that choice.

- APIkit for SOAP 1.7.0 supports JDK 8, 11, and 17 on Mule runtime 4.1.x and later. Use 1.7.0 when
  the project stays on a Mule runtime earlier than 4.9.11, or on JDK 8 or 11.

- APIkit for SOAP 2.x requires JDK 17 and Mule runtime 4.9.11 or later. Use 2.x when the application
  relies on Spring bundled with the module to apply `cxf.xml`.

- APIkit for SOAP 3.0.0 requires JDK 17 and Mule runtime 4.9.11 or later. Use 3.0.0 for new
  projects. This version supports Spring 7 and doesn’t bundle Spring. Add Spring 7 as a shared
  library to apply `cxf.xml`. See
  [Supply Spring to Apply cxf.xml](https://docs.mulesoft.com/apikit/latest/apikit-4-for-soap#supply-spring-for-cxf-configuration).

## Prerequisites

- Install the required software:

  - Studio 7.1 or later for 1.7.0. Studio 7.21 or later for 2.x and 3.0.0.

  - A supported Mule runtime for the APIkit for SOAP version (4.1.x or later for 1.7.0; 4.9.11 or
    later for 2.x and 3.0.0)

  - The APIkit for SOAP module version that matches your Mule runtime, JDK, and CXF configuration
    (1.7.0, 2.x, or 3.0.0)

    Studio includes the Anypoint APIkit SOAP extension.

- Download and install a SOAP client.

  For example, [SoapUI](https://www.soapui.org/downloads/soapui.html).

- Download or obtain the URL for a WSDL file.

  For example, [WSDL tshirt2.wsdl](https://docs.mulesoft.com/apikit/latest/_attachments/tshirt2.wsdl).

## See Also

- [Implementing a SOAP Interface](https://docs.mulesoft.com/apikit/latest/implementing-apikit-4-for-soap)
