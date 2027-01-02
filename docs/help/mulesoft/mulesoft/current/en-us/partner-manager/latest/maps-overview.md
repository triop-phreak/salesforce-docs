---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 31c7947de40be98682215b49532dec80da1a0c62d14685593e1486dbdd555e41
title: Translation Maps
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/partner-manager/latest/maps-overview.md
canonical_url: https://docs.mulesoft.com/partner-manager/latest/maps-overview
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 02f5281115f5dec739a1830240cc5579893d1515f2fdb94699725def86002d85
description: MuleSoft Documentation Site
products:
  - Partner Manager
release: 2.x
latest: true
---
---
product: Partner Manager
version: 2.x
is-latest-version: true
---

# Translation Maps

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Translation maps are DataWeave transformation files that enable Anypoint Partner Manager to convert
business transactions between your partner’s message formats and your organization’s enterprise
application message formats. These maps are essential for B2B integration, allowing seamless data
exchange between different systems and formats.

## Get Started with Translation Maps

To use translation maps in Partner Manager:

1.  Start by creating or customizing a DataWeave maps in Anypoint Studio.

2.  Import the completed map to the [Maps](https://docs.mulesoft.com/partner-manager/latest/maps) page in Partner Manager.

3.  Select and deploy the map in message flows.

4.  Version the map as your business requirements evolve.

5.  Apply updated versions of your translation maps without needing to individually upload the map
    file to each message flow.

## Supported Map Formats and Transformations

Partner Manager supports mapping translations between these formats:

- **Partner formats**

  CSV, EDIFACT, X12, JSON, or XML

- **Enterprise application formats**

  CSV, JSON, or XML

## See Also

- [Creating Translation Maps](https://docs.mulesoft.com/partner-manager/latest/partner-manager-maps)

- [Adding and Versioning Maps](https://docs.mulesoft.com/partner-manager/latest/maps)

- [Creating Inbound Message Flows](https://docs.mulesoft.com/partner-manager/latest/create-inbound-message-flow)

- [Creating Outbound Message Flows](https://docs.mulesoft.com/partner-manager/latest/create-outbound-message-flow)

- [DataWeave Quickstart](https://docs.mulesoft.com/dataweave/latest/dataweave-quickstart)
