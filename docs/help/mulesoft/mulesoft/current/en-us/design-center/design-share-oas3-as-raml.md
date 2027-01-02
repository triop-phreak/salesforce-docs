---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 9ebbe8dd25c497e59dc636b8f9691999c1fffa48ac48409ae89871229554a5b1
title: Sharing an OAS 3.0 API Specification as a RAML 1.0 Specification
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/design-center/design-share-oas3-as-raml.md
canonical_url: https://docs.mulesoft.com/design-center/design-share-oas3-as-raml
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b28fd9bdc9201c829fefab058a45828f772f4392ea323219095993d74600a885
description: MuleSoft Documentation Site
products:
  - Design Center
latest: true
---
---
product: Design Center
---

# Sharing an OAS 3.0 API Specification as a RAML 1.0 Specification

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

You can share an OAS 3.0 API specification in Anypoint Exchange as a RAML API specification. Other
developers can then download the RAML version for use in Anypoint Studio or third-party IDEs or for
implementation with API Manager.

1.  Import the OAS 3.0 API specification into API Designer.

2.  Click the three dots next to the filename in the **Files** pane and select **Duplicate**.

3.  In the **Duplicate As** dialog, select **RAML**.

4.  Set the root file of the project to the RAML version of the API specification.

5.  Publish the project to Anypoint Exchange.

> [!NOTE] If you want to share an OAS 3.0 specification in OAS 2, download your OAS 3.0
> specification from API Designer as-is and then convert it to OAS 2.0 by using a tool such as
> APIMatic transformer.
